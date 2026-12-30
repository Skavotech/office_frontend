import DevelopmentDashboard from "../Dashboards/DevelopmentDashboard";
import DepartmentViewFactory from "../DepartmentViewFactory";

export default function DeveloperView({ employees }) {
  return <DepartmentViewFactory title="Developer" subtitle="Development team performance and activities" Dashboard={DevelopmentDashboard} employees={employees} />;
}
