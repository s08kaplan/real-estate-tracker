import { useEffect, useState } from "react";
import { useDebounce } from "~/lib/useDebounce";

type Props = { value: string; onChange: (v: string) => void; placeholder?: string };

export function SearchInput({ value, onChange, placeholder = "Search" }: Props) {
  const [local, setLocal] = useState(value);
  const debounced = useDebounce(local);
  useEffect(() => setLocal(value), [value]);
  useEffect(() => {
    if (debounced !== value) onChange(debounced);
  }, [debounced]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <input className="input search" type="search" value={local} placeholder={placeholder} onChange={(e) => setLocal(e.target.value)} />
  );
}
