import { Modal } from "~/components/ui/Modal";
import { useToast } from "~/components/ui/Toast";
import { useSaveParty } from "~/hooks/useParties";
import type { Party, PartyKind } from "~/types";
import { PartyForm } from "./PartyForm";

type Props = { kind: PartyKind; open: boolean; party: Party | null; onClose: () => void };

export function PartyFormModal({ kind, open, party, onClose }: Props) {
  const save = useSaveParty(kind, party?._id);
  const toast = useToast();
  const noun = kind === "buyers" ? "buyer" : "seller";
  return (
    <Modal open={open} onClose={onClose} wide title={party ? `Edit ${noun}` : `Add ${noun}`}>
      {/* remounts per party so the form always starts from the right values */}
      <PartyForm
        key={party?._id ?? "new"}
        kind={kind}
        party={party}
        submitting={save.isPending}
        error={save.error?.message}
        onCancel={onClose}
        onSubmit={(payload) => save.mutate(payload, { onSuccess: ({ detail }) => { toast(detail); onClose(); } })}
      />
    </Modal>
  );
}
