import MarketingDashboard from "../Dashboards/MarketingDashboard";
import DepartmentViewFactory from "../DepartmentViewFactory";

export default function MarketingView({ employees }) {
  return <DepartmentViewFactory title="Marketing" subtitle="Marketing team performance and activities" Dashboard={MarketingDashboard} employees={employees} />;
}
