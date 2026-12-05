import StatCard from "./StatCard";
import { StatsGrid as Grid } from "../styles/DashboardStyles";

export default function StatsGrid({ metrics }) {
  return (
    <Grid>
      <StatCard icon="₹" title="Revenue" value={metrics.revenue} growth="+12.5%" background="linear-gradient(125deg,#f66b78,#ef405b)" />
      <StatCard icon="🛒" title="Sales" value={metrics.sales} growth="+8.3%" background="linear-gradient(125deg,#ffdc70,#ffbf2e)" dark />
      <StatCard icon="▣" title="Orders" value={metrics.orders} growth="+10.1%" background="linear-gradient(125deg,#b9df5c,#91c42c)" dark />
      <StatCard icon="♟" title="Customers" value={metrics.customers} growth="+7.6%" background="linear-gradient(125deg,#4eb4df,#1689bd)" />
    </Grid>
  );
}