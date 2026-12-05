import { Panel, PanelTitle, TitleLeft, TitleIcon, TableWrap, OrdersTable, StatusPill } from "../styles/DashboardStyles";
import { statusColors } from "../data/dashboardData";

export default function RecentOrders({ orders }) {
  return (
    <Panel>
      <PanelTitle>
        <TitleLeft><TitleIcon>▤</TitleIcon><h2>Recent Orders</h2></TitleLeft>
        <span style={{ color: "#75449a", fontSize: 13, fontWeight: 600 }}>View All →</span>
      </PanelTitle>
      <TableWrap>
        <OrdersTable>
          <thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Status</th><th>Total</th></tr></thead>
          <tbody>
            {orders.length ? orders.slice(0, 8).map(order => {
              const s = statusColors[order.status];
              return <tr key={order.id}>
                <td><b>{order.id}</b></td><td>{order.customer}</td>
                <td>{new Date(`${order.date}T00:00:00`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</td>
                <td><StatusPill $color={s.color} $bg={s.bg} $dot={s.dot}>{order.status}</StatusPill></td>
                <td>₹{order.total.toLocaleString("en-IN")}</td>
              </tr>;
            }) : <tr><td colSpan="5" style={{ textAlign: "center", padding: 25 }}>No orders match these filters.</td></tr>}
          </tbody>
        </OrdersTable>
      </TableWrap>
    </Panel>
  );
}