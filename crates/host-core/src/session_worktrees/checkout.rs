//! Branch list and switch for a session's checkout: the project checkout of
//! an ordinary session, or the session's own worktree for an isolated one.
//!
//! Switching runs the same hardened non-interactive git as the isolated
//! worktree lifecycle; git itself refuses a switch that would overwrite
//! local changes, and that refusal is reported as-is.
//!
//! Every git call runs on a blocking thread: `git switch` walks the whole
//! working tree and may take seconds in a large repository, which would
//! otherwise stall the async executor that also serves UI requests.

use std::path::{Path, PathBuf};

use super::git::GitRunner;
use super::history;
use super::WorktreeError;

#[derive(Debug, serde::Serialize)]
#[serde(rename_all = "camelCase")]
pub struct SwitchOutcome {
    branch: String,
}

/// Run a git call on the blocking pool. The runner is cloned because the
/// closure must be `'static`.
async fn blocking_git<T, F>(git: &GitRunner, work: F) -> Result<T, WorktreeError>
where
    T: Send + 'static,
    F: FnOnce(GitRunner) -> Result<T, WorktreeError> + Send + 'static,
{
    let git = git.clone();
    tokio::task::spawn_blocking(move || work(git))
        .await
        .map_err(|error| WorktreeError::new("WORKTREE_INTERNAL", error.to_string()))?
}

fn run_switch(
    git: &GitRunner,
    root: &Path,
    args: &[&str],
    what: &str,
) -> Result<SwitchOutcome, WorktreeError> {
    let output = git.output_blocking(root, args)?;
    if output.success() {
        return Ok(SwitchOutcome {
            branch: args.last().copied().unwrap_or_default().to_string(),
        });
    }
    let stderr = output.stderr.trim();
    let detail = if stderr.is_empty() {
        format!("{what} failed")
    } else {
        stderr.lines().take(6).collect::<Vec<_>>().join(" ")
    };
    Err(WorktreeError::new("WORKTREE_GIT_FAILED", detail))
}

pub async fn list(
    git: &GitRunner,
    root: &Path,
) -> Result<Option<history::BranchList>, WorktreeError> {
    let root: PathBuf = root.to_path_buf();
    blocking_git(git, move |git| {
        let branches = git.output_blocking(
            &root,
            &[
                "for-each-ref",
                "--sort=-committerdate",
                "--count=200",
                "--format=%(refname:short)",
                "refs/heads/",
            ],
        )?;
        if !branches.success() {
            return Err(WorktreeError::new(
                "WORKTREE_GIT_FAILED",
                branches.stderr.trim().to_string(),
            ));
        }
        let current = git.output_blocking(&root, &["symbolic-ref", "--quiet", "HEAD"])?;
        let current = current
            .stdout
            .trim()
            .strip_prefix("refs/heads/")
            .map(str::to_string);
        let branches = branches
            .stdout
            .lines()
            .map(str::trim)
            .filter(|line| !line.is_empty())
            .map(str::to_string)
            .collect::<Vec<_>>();
        Ok(Some(history::BranchList { branches, current }))
    })
    .await
}

pub async fn switch(
    git: &GitRunner,
    root: &Path,
    branch: &str,
) -> Result<SwitchOutcome, WorktreeError> {
    let name = branch.trim().to_string();
    if name.is_empty() || name.len() > 255 || name.starts_with('-') {
        return Err(WorktreeError::new(
            "WORKTREE_GIT_FAILED",
            "invalid branch name",
        ));
    }
    let root = root.to_path_buf();
    blocking_git(git, move |git| {
        run_switch(&git, &root, &["switch", "--", &name], "git switch")
    })
    .await
}

/// Validate a new branch name without running git: the same bounds as
/// `switch`, plus the characters git refuses in a ref name.
fn valid_new_branch(name: &str) -> bool {
    if name.is_empty() || name.len() > 255 || name.starts_with('-') {
        return false;
    }
    if name.contains(char::is_whitespace) || name.contains("..") || name.contains('~') {
        return false;
    }
    !name
        .chars()
        .any(|c| matches!(c, ':' | '^' | '?' | '*' | '[' | '\\' | ' '))
}

/// `git switch --create <branch>`: branch off HEAD and check the new branch
/// out in one step, as Codex's "create branch" does.
pub async fn create(
    git: &GitRunner,
    root: &Path,
    branch: &str,
) -> Result<SwitchOutcome, WorktreeError> {
    let name = branch.trim().to_string();
    if !valid_new_branch(&name) {
        return Err(WorktreeError::new(
            "WORKTREE_GIT_FAILED",
            "invalid branch name",
        ));
    }
    let root = root.to_path_buf();
    blocking_git(git, move |git| {
        run_switch(
            &git,
            &root,
            &["switch", "--create", &name],
            "git switch --create",
        )
    })
    .await
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::session_worktrees::test_support::{git_cmd, init_repo};

    #[tokio::test]
    async fn create_switches_to_a_new_branch_and_rejects_bad_names() {
        let dir = tempfile::tempdir().unwrap();
        let repo = init_repo(&dir.path().join("project"));
        let git = GitRunner::default();
        git_cmd(&repo, &["commit", "--allow-empty", "-qm", "base"]);
        let outcome = create(&git, &repo, "feature/x").await.unwrap();
        assert_eq!(outcome.branch, "feature/x");
        let current = git
            .run(&repo, &["rev-parse", "--abbrev-ref", "HEAD"])
            .await
            .unwrap();
        assert_eq!(current.trim(), "feature/x");
        for bad in ["", " ", "-x", "a..b", "a b", "a:b"] {
            let error = create(&git, &repo, bad).await.unwrap_err();
            assert_eq!(error.code, "WORKTREE_GIT_FAILED", "rejects {bad:?}");
        }
    }

    #[tokio::test]
    async fn switch_moves_between_local_branches_and_lists_them() {
        let dir = tempfile::tempdir().unwrap();
        let repo = init_repo(&dir.path().join("project"));
        let git = GitRunner::default();
        git_cmd(&repo, &["commit", "--allow-empty", "-qm", "base"]);
        create(&git, &repo, "feature/a").await.unwrap();
        create(&git, &repo, "feature/b").await.unwrap();
        let listed = list(&git, &repo).await.unwrap().unwrap();
        assert!(listed.branches.contains(&"feature/a".to_string()));
        assert!(listed.branches.contains(&"feature/b".to_string()));
        assert_eq!(listed.current.as_deref(), Some("feature/b"));
        let outcome = switch(&git, &repo, "feature/a").await.unwrap();
        assert_eq!(outcome.branch, "feature/a");
        let after = list(&git, &repo).await.unwrap().unwrap();
        assert_eq!(after.current.as_deref(), Some("feature/a"));
    }
}
