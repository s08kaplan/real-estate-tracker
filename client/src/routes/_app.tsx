import { Outlet, createFileRoute, redirect, useRouterState } from "@tanstack/react-router";
import { Sidebar } from "~/components/layout/Sidebar";
import { meQuery } from "~/hooks/useAuth";

export const Route = createFileRoute("/_app")({
  // The session cookie belongs to the API origin, so the server render can't see it.
  // The signed-in area renders in the browser only; login and register still server-render.
  ssr: false,
  beforeLoad: async ({ context }) => {
    const user = await context.queryClient.ensureQueryData(meQuery).catch(() => null);
    if (!user) throw redirect({ to: "/login" });
  },
  component: AppLayout,
});

function AppLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="shell">
      <Sidebar />
      <main className="main">
        {/* key restarts the page-enter animation on every navigation */}
        <div key={pathname} className="page"><Outlet /></div>
      </main>
    </div>
  );
}
