import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Panel, PanelTitle, TitleLeft, TitleIcon } from "../styles/DashboardStyles";

export default function RevenueChart({ data }) {
  return (
    <Panel>
      <PanelTitle>
        <TitleLeft><TitleIcon>↗</TitleIcon><h2>Revenue / Sales Trend</h2></TitleLeft>
      </PanelTitle>
      <div style={{ width: "100%", height: 270 }}>
        <ResponsiveContainer>
          <LineChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
            <CartesianGrid stroke="#e9e6ed" strokeDasharray="0" />
            <XAxis dataKey="date" tick={{ fill: "#39334c", fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={v => `${v / 1000}k`} tick={{ fill: "#39334c", fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip formatter={v => `₹${Number(v).toLocaleString("en-IN")}`} />
            <Legend />
            <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#f05269" strokeWidth={3} dot={{ r: 4, fill: "#f05269" }} activeDot={{ r: 6 }} />
            <Line type="monotone" dataKey="sales" name="Sales" stroke="#218fc5" strokeWidth={3} dot={{ r: 4, fill: "#218fc5" }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}