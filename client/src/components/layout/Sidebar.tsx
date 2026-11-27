import { Link } from "@tanstack/react-router";
import { BrandMark } from "./BrandMark";
import { UserMenu } from "./UserMenu";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/properties", label: "Properties" },
  { to: "/buyers", label: "Buyers" },
  { to: "/sellers", label: "Sellers" },
] as const;

export function Sidebar() {
  return (
    <aside className="sidebar">
      <BrandMark />
      <nav className="nav">
        {links.map((l) => (
          <Link key={l.to} to={l.to} className="nav-link" activeProps={{ className: "nav-link active" }}>
            {l.label}
          </Link>
        ))}
      </nav>
      <UserMenu />
    </aside>
  );
}
