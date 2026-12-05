import { Insight, PrimaryButton } from "../styles/DashboardStyles";

export default function InsightsCard() {
  return (
    <Insight>
      <div style={{ fontSize: 38, marginBottom: 6 }}>📈</div>
      <h2>Grow Your Business with Smart Insights!</h2>
      <p>Track orders, analyze performance and make data-driven decisions.</p>
      <PrimaryButton onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Explore Analytics&nbsp; →</PrimaryButton>
      <div aria-hidden="true" style={{ position: "absolute", right: 18, bottom: 8, fontSize: 66, opacity: .75 }}>💻</div>
    </Insight>
  );
}