import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { Panel, PanelTitle, TitleLeft, TitleIcon } from "../styles/DashboardStyles";

export default function OrderStatusChart({ data, total }) {
  return (
    <Panel>
      <PanelTitle><TitleLeft><TitleIcon>◔</TitleIcon><h2>Order Status</h2></TitleLeft></PanelTitle>
      <div style={{ display: "flex", alignItems: "center", gap: 8, minHeight: 270 }}>
        <div style={{ width: "62%", height: 250, minWidth: 0, position: "relative" }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius="43%" outerRadius="78%" paddingAngle={1} labelLine={false} label={({ value }) => `${value}%`}>
                {data.map((entry, index) => <Cell key={entry.name} fill={entry.fill} stroke="#fff" strokeWidth={2} />)}
              </Pie>
              <Tooltip formatter={v => `${v}%`} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", pointerEvents: "none" }}>
            <strong style={{ fontSize: 22, color: "#28233f" }}>{total.toLocaleString("en-IN")}</strong>
            <span style={{ fontSize: 11 }}>Total Orders</span>
          </div>
        </div>
        <div style={{ display: "grid", gap: 13, flex: 1 }}>
          {data.map(item => (
            <div key={item.name} style={{ display: "flex", gap: 9, alignItems: "flex-start", fontSize: 13 }}>
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: item.fill, marginTop: 3, flex: "0 0 12px" }} />
              <span><b style={{ fontWeight: 600 }}>{item.name}</b><br />{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}