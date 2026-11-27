import { Button } from "./Button";
import { Modal } from "./Modal";

type Props = { open: boolean; title: string; text: string; confirmLabel: string; loading?: boolean; onConfirm: () => void; onClose: () => void };

export function ConfirmDialog({ open, title, text, confirmLabel, loading, onConfirm, onClose }: Props) {
  return (
    <Modal open={open} title={title} onClose={onClose}>
      <p className="muted">{text}</p>
      <div className="form-actions">
        <Button variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="danger" loading={loading} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
