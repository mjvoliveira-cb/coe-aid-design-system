import { useEffect, useId, useRef, type ReactNode } from "react";
import { Button } from "./Button";

export interface DialogProps {
  open: boolean;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  closeLabel?: ReactNode;
  onClose: () => void;
}

export function Dialog({
  children,
  closeLabel = "Close",
  description,
  footer,
  onClose,
  open,
  title,
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const ignoreCloseEventRef = useRef(false);
  const generatedId = useId();
  const titleId = `aid-ds-dialog-title-${generatedId}`;
  const descriptionId = description == null ? undefined : `aid-ds-dialog-description-${generatedId}`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      if (typeof dialog.showModal !== "function") {
        throw new Error("The Dialog component requires native HTML dialog support.");
      }
      dialog.showModal();
    } else if (!open && dialog.open) {
      ignoreCloseEventRef.current = true;
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="aid-ds-dialog"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onKeyDown={(event) => {
        if (event.key === "Escape" && dialogRef.current?.open) {
          event.preventDefault();
          dialogRef.current.close();
        }
      }}
      onClose={() => {
        if (ignoreCloseEventRef.current) {
          ignoreCloseEventRef.current = false;
          return;
        }
        onClose();
      }}
    >
      <header className="aid-ds-dialog__header">
        <h2 id={titleId}>{title}</h2>
        <Button
          className="aid-ds-dialog__close"
          variant="secondary"
          onClick={() => dialogRef.current?.close()}
        >
          {closeLabel}
        </Button>
      </header>
      {description != null && (
        <div className="aid-ds-dialog__description" id={descriptionId}>
          {description}
        </div>
      )}
      <div className="aid-ds-dialog__content">{children}</div>
      {footer != null && (
        <div className="aid-ds-dialog__footer">{footer}</div>
      )}
    </dialog>
  );
}

Dialog.displayName = "Dialog";
