import { createFileRoute } from "@tanstack/react-router";
import { PartiesPage } from "~/components/parties/PartiesPage";

export const Route = createFileRoute("/_app/sellers")({ component: () => <PartiesPage kind="sellers" /> });
