import { Avatar } from "@mui/material";
import { Topbar, Heading, LogoMark } from "../styles/DashboardStyles";

export default function Header() {
  return (
    <Topbar>
      <Heading>
        <LogoMark>▥</LogoMark>
        <div>
          <h1>Order Management Dashboard</h1>
          <p>Track your business performance at a glance</p>
        </div>
      </Heading>
      <Avatar sx={{ width: 45, height: 45, bgcolor: "#eadcf6", color: "#75449a", fontWeight: 700 }}>SP</Avatar>
    </Topbar>
  );
}