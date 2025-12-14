import React from "react";

function TableItem({ columns, row }) {
  return (
    <tr
      className="hover:bg-slate-50 h-[50px] dark:hover:bg-slate-800 transition"
    >
      {columns.map((col) => (
        <td
          key={col.key}
          className="px-4 py-3 text-[12px] text-slate-500 dark:text-slate-400"
        >
          {col.render ? col.render(row) : row[col.key]}
        </td>
      ))}
      <td className="px-4 py-3">
        <button className="bg-slate-200 text-slate-800 hover:bg-slate-300 dark:bg-slate-600 dark:text-white dark:hover:bg-slate-500 transition text-sm px-3 py-1.5 rounded-lg">
          Edit
        </button>
      </td>
    </tr>
  );
}

export default TableItem;
