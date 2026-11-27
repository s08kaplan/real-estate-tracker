import { SearchInput } from "~/components/ui/SearchInput";
import { Select } from "~/components/ui/Select";
import { LISTING_OPTIONS, STATUS_OPTIONS } from "~/constants";
import type { PropertySearch } from "~/schemas/property";

type Props = { search: PropertySearch; onChange: (patch: Partial<PropertySearch>) => void };

export function PropertyFilters({ search, onChange }: Props) {
  return (
    <div className="filters">
      <SearchInput value={search.q ?? ""} onChange={(q) => onChange({ q, page: 1 })} placeholder="Search title, city, district" />
      <Select aria-label="Status" value={search.status ?? ""} placeholder="Any status" options={STATUS_OPTIONS}
        onChange={(e) => onChange({ status: (e.target.value || undefined) as PropertySearch["status"], page: 1 })} />
      <Select aria-label="Listing type" value={search.listingType ?? ""} placeholder="Sale or rent" options={LISTING_OPTIONS}
        onChange={(e) => onChange({ listingType: (e.target.value || undefined) as PropertySearch["listingType"], page: 1 })} />
      <Select aria-label="Sort" value={search.sort}
        options={[
          { value: "newest", label: "Newest first" },
          { value: "oldest", label: "Oldest first" },
          { value: "fee_asc", label: "Fee: low to high" },
          { value: "fee_desc", label: "Fee: high to low" },
        ]}
        onChange={(e) => onChange({ sort: e.target.value as PropertySearch["sort"], page: 1 })} />
    </div>
  );
}
