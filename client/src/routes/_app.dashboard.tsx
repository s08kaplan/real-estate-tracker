import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { RecentProperties } from "~/components/dashboard/RecentProperties";
import { StatCard } from "~/components/dashboard/StatCard";
import { StatusBars } from "~/components/dashboard/StatusBars";
import { PageHeader } from "~/components/ui/PageHeader";
import { Spinner } from "~/components/ui/Spinner";
import { dashboardQuery } from "~/hooks/useProperties";

export const Route = createFileRoute("/_app/dashboard")({ component: Dashboard });

function Dashboard() {
  const { data, isPending, error } = useQuery(dashboardQuery);
  if (isPending) return <div className="center"><Spinner /></div>;
  if (error || !data) return <p className="form-error">Could not load the dashboard.</p>;
  return (
    <>
      <PageHeader title="Dashboard" subtitle="Where your portfolio stands today" />
      <div className="stats">
        <StatCard label="Properties" value={data.properties} />
        <StatCard label="Available" value={data.statusCounts.available ?? 0} />
        <StatCard label="Buyers" value={data.buyers} />
        <StatCard label="Sellers" value={data.sellers} />
      </div>
      <div className="grid-2 align-start">
        <section className="card stack"><h3>By status</h3><StatusBars counts={data.statusCounts} /></section>
        <section className="card stack"><h3>Recently added</h3><RecentProperties items={data.recent} /></section>
      </div>
    </>
  );
}
