import Table from "@/components/molecules/Table/Table";
import { latestOrdersData } from "@/data/latestOrdersData";
import StatusBadge from "@/components/atoms/StatusBadge/StatusBadge";

const orderColumns = [
  { key: "orderId" },
  {
    key: "user",
    render: (row) => (
      <div className="flex items-center gap-3">
        <img src={row.avatar} className="w-9 h-9 rounded-full" />
        <span className="font-medium text-[12px] text-slate-900 dark:text-slate-200 ">
          {row.user}
        </span>
      </div>
    ),
  },
  {
    key: "status",
    render: (row) => <StatusBadge value={row.status} />,
  },
  { key: "price", render: (row) => `$${row.price}` },
  { key: "date" },
];

 function LatestOrders() {
  return (
    <div className="bg-white dark:bg-[#2A3142] rounded-md p-6 shadow-lg">
      <h2 className="text-xl font-semibold mb-5">Latest Orders</h2>
      <Table columns={orderColumns} data={latestOrdersData} />
    </div>
  );
}


export default LatestOrders