import { useTranslation } from "react-i18next";
import { IconLink, IconX } from "../../components/icons";
import { Button } from "../../components/ui";

/**
 * A plugin/browser-provided text context shown beside the composer, never in
 * the editable draft. Its body travels with the prompt only while the card is
 * attached (DriFox input-context parity).
 */
export function ContextReferenceCard({
  title,
  text,
  onRemove,
  disabled,
}: {
  title: string;
  text: string;
  onRemove?: () => void;
  disabled?: boolean;
}) {
  const { t } = useTranslation();
  const preview = text.length > 420 ? `${text.slice(0, 420)}…` : text;
  const removeLabel = t("chat.removeFileReference", { name: title });
  return (
    <span className="context-reference-card" data-kind="context" title={preview}>
      <span className="context-reference-main">
        <IconLink size={13} />
        <span className="context-reference-name">{title}</span>
      </span>
      {onRemove ? (
        <Button
          type="button"
          variant="ghost"
          className="context-reference-remove"
          aria-label={removeLabel}
          title={removeLabel}
          disabled={disabled}
          onMouseDown={(event) => event.preventDefault()}
          onClick={onRemove}
        >
          <IconX size={12} />
        </Button>
      ) : null}
    </span>
  );
}
