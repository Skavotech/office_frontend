import HRDashboard from "../Dashboards/HRDashboard";
import DepartmentViewFactory from "../DepartmentViewFactory";

export default function DesignerView({ employees }) {
  return <DepartmentViewFactory title="Designer" subtitle="Design team performance and activities" Dashboard={HRDashboard} employees={employees} />;
}
