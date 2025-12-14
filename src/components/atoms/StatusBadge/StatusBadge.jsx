function StatusBadge({ value }) {
  const styles = {
    Delivered:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400",
    Shipped:
      "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400",
    Cancel: "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400",
    Confirm:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400",
    "Waiting payment":
      "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400",
    "Payment expired":
      "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400",
  };

  return (
    <span
      className={`text-xs font-semibold px-3 py-1 rounded-full w-fit ${
        styles[value] || "bg-slate-100 text-slate-600"
      }`}
    >
      {value}
    </span>
  );
}

export default StatusBadge;
