import { useState } from "react";
import { SidebarShell, Brand, NavItem } from "../styles/DashboardStyles";

const items = [
  ["⌂", "Dashboard"], ["🛒", "Orders"], ["♟", "Customers"],
  ["▣", "Products"], ["▥", "Analytics"], ["⚙", "Settings"],
];

export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");
  return (
    <SidebarShell>
      <Brand><span>🛍️</span>OrderPro</Brand>
      <nav>
        {items.map(([icon, label]) => (
          <NavItem key={label} $active={active === label} onClick={() => setActive(label)}>
            <span>{icon}</span><span>{label}</span>
          </NavItem>
        ))}
      </nav>
    </SidebarShell>
  );
}