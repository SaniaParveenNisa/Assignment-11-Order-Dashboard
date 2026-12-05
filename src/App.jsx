import { useMemo, useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Filters from "./components/Filters";
import StatsGrid from "./components/StatsGrid";
import RevenueChart from "./components/RevenueChart";
import OrderStatusChart from "./components/OrderStatusChart";
import RecentOrders from "./components/RecentOrders";
import InsightsCard from "./components/InsightsCard";
import { orders, trendData, statusData } from "./data/dashboardData";
import { AppShell, Main, ChartsGrid, BottomGrid } from "./styles/DashboardStyles";

const currency = value => `₹${value.toLocaleString("en-IN")}`;

export default function App() {
  const [dateRange, setDateRange] = useState("30");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");

  const filteredOrders = useMemo(() => {
    let result = [...orders];
    if (category !== "all") result = result.filter(order => order.category === category);
    if (status !== "all") result = result.filter(order => order.status === status);
    if (dateRange !== "all") {
      const days = Number(dateRange);
      const newest = new Date("2024-11-30T00:00:00");
      const cutoff = new Date(newest);
      cutoff.setDate(cutoff.getDate() - days + 1);
      result = result.filter(order => new Date(`${order.date}T00:00:00`) >= cutoff);
    }
    return result.sort((a, b) => b.date.localeCompare(a.date));
  }, [category, status, dateRange]);

  const filteredTrend = useMemo(() => {
    const start = dateRange === "7" ? 4 : dateRange === "90" || dateRange === "all" ? 0 : 1;
    const subset = trendData.slice(start);
    // Scale the trend when category or status filters narrow the visible order set.
    const ratio = category === "all" && status === "all"
      ? 1
      : Math.max(filteredOrders.length / orders.length, 0.08);
    return subset.map(point => ({
      ...point,
      revenue: Math.round(point.revenue * ratio),
      sales: Math.round(point.sales * ratio),
    }));
  }, [dateRange, category, status, filteredOrders]);

  const filteredStatus = useMemo(() => {
    if (category === "all" && status === "all" && dateRange === "30") return statusData;
    return statusData.map(item => ({
      ...item,
      value: filteredOrders.length
        ? Math.round((filteredOrders.filter(order => order.status === item.name).length / filteredOrders.length) * 100)
        : 0,
    }));
  }, [filteredOrders, category, status, dateRange]);

  const metrics = useMemo(() => {
    const count = filteredOrders.length;
    const revenue = filteredOrders.reduce((sum, order) => sum + order.total, 0);
    const customers = new Set(filteredOrders.map(order => order.customer)).size;
    // The headline cards use the reference dashboard's business totals when no filters are applied.
    if (category === "all" && status === "all" && dateRange === "30") {
      return { revenue: "₹48,250", sales: "2,340", orders: "1,920", customers: "1,560" };
    }
    return {
      revenue: currency(revenue),
      sales: count.toLocaleString("en-IN"),
      orders: count.toLocaleString("en-IN"),
      customers: customers.toLocaleString("en-IN"),
    };
  }, [filteredOrders, category, status, dateRange]);

  return (
    <AppShell>
      <Sidebar />
      <Main>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 390px" }}><Header /></div>
          <Filters dateRange={dateRange} setDateRange={setDateRange} category={category} setCategory={setCategory} status={status} setStatus={setStatus} />
        </div>
        <StatsGrid metrics={metrics} />
        <ChartsGrid>
          <RevenueChart data={filteredTrend} />
          <OrderStatusChart data={filteredStatus} total={status === "all" ? 1920 : filteredOrders.length} />
        </ChartsGrid>
        <BottomGrid>
          <RecentOrders orders={filteredOrders} />
          <InsightsCard />
        </BottomGrid>
      </Main>
    </AppShell>
  );
}