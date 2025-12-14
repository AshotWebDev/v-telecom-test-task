import { latestTransactionsData } from "@/data/latestTransactions";
import Table from "@/components/molecules/Table/TAble";
import StatusBadge from "../../atoms/StatusBadge/StatusBadge";

const transactionColumns = [
  {
    key: "user",
    render: (row) => (
      <div className="flex items-center gap-3">
        <img src={row.avatar} className="w-9 h-9 rounded-full" />
        <span className="font-medium text-[12px] text-slate-900 dark:text-slate-200">
          {row.user}
        </span>
      </div>
    ),
  },
  {
    key: "status",
    render: (row) => <StatusBadge value={row.status} />,
  },
  { key: "amount", render: (row) => `$${row.amount}` },
  { key: "date" },
];

 function LatestTransactions() {
  return (
    <div className="bg-white dark:bg-[#2A3142] rounded-md p-6 shadow-lg">
      <h2 className="text-xl font-semibold mb-5">Latest Transactions</h2>
      <Table
        columns={transactionColumns}
        data={latestTransactionsData}
      />
    </div>
  );
}

export default LatestTransactions
