import { createFileRoute } from "@tanstack/react-router";
import { PartiesPage } from "~/components/parties/PartiesPage";

export const Route = createFileRoute("/_app/buyers")({ component: () => <PartiesPage kind="buyers" /> });
