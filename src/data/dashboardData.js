export const statusColors = {
  Completed: { color: "#477b13", bg: "#eff7e4", dot: "#8fbd28" },
  Processing: { color: "#176ca7", bg: "#e8f3fb", dot: "#2696d2" },
  Pending: { color: "#a97708", bg: "#fff6df", dot: "#f3bd35" },
  Cancelled: { color: "#c83249", bg: "#ffebee", dot: "#f05269" },
};

export const orders = [
  { id: "#ORD1024", customer: "Priya Sharma", date: "2024-11-30", status: "Completed", total: 2499, category: "Electronics" },
  { id: "#ORD1023", customer: "Rahul Verma", date: "2024-11-29", status: "Processing", total: 1799, category: "Fashion" },
  { id: "#ORD1022", customer: "Anjali Mehta", date: "2024-11-28", status: "Pending", total: 3200, category: "Home" },
  { id: "#ORD1021", customer: "Vikram Singh", date: "2024-11-27", status: "Cancelled", total: 1299, category: "Accessories" },
  { id: "#ORD1020", customer: "Sneha Patel", date: "2024-11-26", status: "Completed", total: 2199, category: "Electronics" },
  { id: "#ORD1019", customer: "Aarav Gupta", date: "2024-11-24", status: "Processing", total: 4599, category: "Home" },
  { id: "#ORD1018", customer: "Ishita Roy", date: "2024-11-22", status: "Completed", total: 899, category: "Fashion" },
  { id: "#ORD1017", customer: "Kabir Das", date: "2024-11-20", status: "Pending", total: 1599, category: "Accessories" },
  { id: "#ORD1016", customer: "Meera Nair", date: "2024-11-18", status: "Completed", total: 2799, category: "Electronics" },
  { id: "#ORD1015", customer: "Arjun Rao", date: "2024-11-15", status: "Processing", total: 1899, category: "Fashion" },
  { id: "#ORD1014", customer: "Riya Sen", date: "2024-11-12", status: "Completed", total: 3499, category: "Home" },
  { id: "#ORD1013", customer: "Dev Malhotra", date: "2024-11-08", status: "Cancelled", total: 999, category: "Accessories" },
];

export const trendData = [
  { date: "Nov 1", revenue: 21000, sales: 12000 },
  { date: "Nov 7", revenue: 32000, sales: 21000 },
  { date: "Nov 11", revenue: 28500, sales: 19000 },
  { date: "Nov 16", revenue: 36000, sales: 25500 },
  { date: "Nov 21", revenue: 36000, sales: 25000 },
  { date: "Nov 30", revenue: 48250, sales: 37000 },
];

export const statusData = [
  { name: "Completed", value: 44, fill: "#a8d33d" },
  { name: "Processing", value: 28, fill: "#2798d0" },
  { name: "Pending", value: 16, fill: "#f5c342" },
  { name: "Cancelled", value: 12, fill: "#f05269" },
];