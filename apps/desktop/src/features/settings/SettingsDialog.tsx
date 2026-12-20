import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { portalOverlay } from "../../components/ui";
import { WindowControls } from "../../components/WindowControls";
import { ModalLayer } from "../../lib/portal-visibility";
import { useModalDialog } from "../../lib/use-modal-dialog";
import { SettingsPage } from "./SettingsPage";

/**
 * Settings as a full-window page over the app. The rail, search and
 * destinations are the same `SettingsPage`; the frame covers the whole window
 * with both columns flush to the top edge, and the back-to-app control sits at
 * the bottom of the rail where Settings is entered (Escape also closes).
 */
export function SettingsDialog({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  useModalDialog(dialogRef, { onClose });

  return portalOverlay(
    <ModalLayer>
      <div
        ref={dialogRef}
        className="settings-page"
        role="dialog"
        aria-modal="true"
        aria-label={t("settings.title")}
        data-surface="settings-dialog"
      >
        <div className="settings-page-drag" aria-hidden="true" />
        <WindowControls />
        <SettingsPage onBack={onClose} />
      </div>
    </ModalLayer>,
  );
}
