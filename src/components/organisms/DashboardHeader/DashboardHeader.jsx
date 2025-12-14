import Breadcrumb from "../../molecules/Breadcrumb/Breadcrumb";
import StatItem from "../../molecules/StatItem/StatItem";

function DashboardHeader() {
  return (
    <header className="w-full py-4">
      <div className="flex items-center justify-between w-full">
        <div>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Dashboard
          </h1>
          <Breadcrumb items={["Lexa", "Dashboard"]} />
        </div>

        <div className="items-center gap-8 hidden  md:flex">
          <StatItem label="Item Sold 1230" color="sky" />
          <StatItem label="Balance $2,317"  color="violet" />
        </div>
      </div>
    </header>
  );
}

export default DashboardHeader;

