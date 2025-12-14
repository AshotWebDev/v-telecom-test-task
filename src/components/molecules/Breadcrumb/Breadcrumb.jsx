function Breadcrumb({ items }) {
  return (
    <nav className="mt-1 flex items-center text-sm text-slate-500 dark:text-slate-400">
      {items.map((item, index) => (
        <span key={item} className="flex items-center">
          <span
            className={
              index === items.length - 1
                ? "text-slate-700 dark:text-slate-200"
                : "hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
            }
          >
            {item}
          </span>
          {index < items.length - 1 && (
            <span className="mx-2 select-none">›</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export default Breadcrumb;
