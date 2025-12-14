import MiniBarChart from "../../atoms/MiniBarChart/MiniBarChart";

function StatItem({ label, color }) {
  return (
    <div className="flex flex-col items-center">
      <MiniBarChart color={color} />

      <p className="mt-1 text-xs text-black dark:text-white font-semibold">{label}</p>
    </div>
  );
}

export default StatItem;
