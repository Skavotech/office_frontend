import QADashboard from "../Dashboards/QADashboard";
import DepartmentViewFactory from "../DepartmentViewFactory";

export default function TesterView({ employees }) {
  return <DepartmentViewFactory title="Tester" subtitle="Testing team performance and activities" Dashboard={QADashboard} employees={employees} />;
}
