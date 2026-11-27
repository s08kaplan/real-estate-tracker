import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { meQuery } from "./useAuth";

// The session cookie lives on the API origin, so this check has to run in the browser.
export function useRedirectIfAuthed() {
  const { data } = useQuery(meQuery);
  const navigate = useNavigate();
  useEffect(() => { if (data) navigate({ to: "/dashboard" }); }, [data, navigate]);
}
