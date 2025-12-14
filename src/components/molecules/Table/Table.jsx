import TableItem from "@/components/atoms/TableItem/TableItem";

function Table({ columns, data }) {
  return (
    <div className="max-h-[420px] overflow-y-auto w-full scrollbar-custom">
      <table className="w-full divide-y divide-slate-200 dark:divide-slate-700 h-full">
        <tbody>
          {data.map((row, i) => (
            <TableItem key={i} columns={columns} row={row} />
          ))}
        </tbody>
      </table>
    </div>
  );
}



export default Table