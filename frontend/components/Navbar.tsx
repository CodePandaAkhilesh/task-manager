"use client";

import { useRouter } from "next/navigation";
import { clearAuth, getUserEmail } from "@/lib/auth";

export default function Navbar() {
  const router = useRouter();
  const email = typeof window !== "undefined" ? getUserEmail() : null;

  function handleLogout() {
    clearAuth();
    router.push("/login");
  }

  return (
    <header className="navbar">
      <div className="nav-title">
        <span>FlowTasks</span>
        <span className="nav-badge">Full-stack demo</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: ".75rem" }}>
        {email && <span className="nav-user">{email}</span>}
        <button className="btn btn-outline btn-sm" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}
