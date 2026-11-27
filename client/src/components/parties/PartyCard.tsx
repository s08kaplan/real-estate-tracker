import { CONTACT_TYPE_OPTIONS } from "~/constants";
import type { PartyRef } from "~/types";

export function PartyCard({ title, party }: { title: string; party?: PartyRef | null }) {
  return (
    <section className="card stack-sm">
      <h3>{title}</h3>
      {!party ? <p className="muted">None linked</p> : (
        <>
          <strong>{party.fullName}</strong>
          <ul className="contact-list">
            {party.contacts?.map((c) => (
              <li key={c._id}>
                <span className="muted">{CONTACT_TYPE_OPTIONS.find((o) => o.value === c.type)?.label}</span>
                <span>{c.value}</span>
                {c.isPrimary && <span className="badge badge-active">Primary</span>}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
