import { Stat, StatIcon, StatInfo } from "../styles/DashboardStyles";

export default function StatCard({ icon, title, value, growth, background, dark = false }) {
  return (
    <Stat $background={background} $dark={dark}>
      <StatIcon>{icon}</StatIcon>
      <StatInfo>
        <span>{title}</span>
        <strong>{value}</strong>
        <small>▲ {growth} vs last month</small>
      </StatInfo>
    </Stat>
  );
}