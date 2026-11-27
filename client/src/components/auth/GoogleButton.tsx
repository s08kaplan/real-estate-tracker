import { useEffect, useRef } from "react";
import { useGoogleLogin } from "~/hooks/useAuth";
import { useToast } from "~/components/ui/Toast";

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (o: { client_id: string; callback: (r: { credential: string }) => void }) => void;
          renderButton: (el: HTMLElement, o: Record<string, unknown>) => void;
        };
      };
    };
  }
}

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined;
const SRC = "https://accounts.google.com/gsi/client";

function loadScript() {
  return new Promise<void>((resolve, reject) => {
    if (window.google) return resolve();
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
    const s = existing ?? Object.assign(document.createElement("script"), { src: SRC, async: true });
    s.addEventListener("load", () => resolve());
    s.addEventListener("error", () => reject(new Error("Google script failed")));
    if (!existing) document.head.appendChild(s);
  });
}

// Google Identity Services returns an ID token; the API verifies it and sets the session cookie.
export function GoogleButton() {
  const ref = useRef<HTMLDivElement>(null);
  const { mutate } = useGoogleLogin();
  const toast = useToast();

  useEffect(() => {
    if (!CLIENT_ID) return;
    loadScript()
      .then(() => {
        window.google!.accounts.id.initialize({
          client_id: CLIENT_ID,
          callback: ({ credential }) => mutate({ credential }, { onError: (e) => toast(e.message, "error") }),
        });
        if (ref.current) window.google!.accounts.id.renderButton(ref.current, { theme: "outline", size: "large", width: 336, text: "continue_with" });
      })
      .catch(() => toast("Could not load Google sign-in", "error"));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!CLIENT_ID) return null;
  return (
    <>
      <div ref={ref} className="google-slot" />
      <div className="divider">or</div>
    </>
  );
}
