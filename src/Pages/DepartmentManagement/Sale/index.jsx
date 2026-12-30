import SalesDashboard from "../Dashboards/SalesDashboard";
import DepartmentViewFactory from "../DepartmentViewFactory";

export default function SaleView({ employees }) {
  return <DepartmentViewFactory title="Sale" subtitle="Sales team performance and activities" Dashboard={SalesDashboard} employees={employees} />;
}
