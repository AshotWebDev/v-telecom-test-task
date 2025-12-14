export default function DropDownItem({
  children,
  disabled = false,
  onClick,
}) {
  return (
    <li>
      <button
        disabled={disabled}
        onClick={onClick}
        className="
          w-full text-left px-4 py-2 text-sm
          text-gray-700 dark:text-gray-200
          hover:bg-gray-100 dark:hover:bg-gray-800
          focus-visible:outline-none
          disabled:opacity-50 disabled:cursor-not-allowed
          transition
        "
      >
        {children}
      </button>
    </li>
  );
}
