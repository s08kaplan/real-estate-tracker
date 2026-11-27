import { useQuery } from "@tanstack/react-query";
import { meQuery, useLogout } from "~/hooks/useAuth";

export function UserMenu() {
  const { data: user } = useQuery(meQuery);
  const logout = useLogout();
  if (!user) return null;
  return (
    <div className="user-menu">
      <div className="avatar" aria-hidden>
        {user.avatarUrl ? <img src={user.avatarUrl} alt="" referrerPolicy="no-referrer" /> : user.name[0]?.toUpperCase()}
      </div>
      <div className="user-meta">
        <strong>{user.name}</strong>
        <button className="link-btn" onClick={() => logout.mutate()}>Log out</button>
      </div>
    </div>
  );
}
