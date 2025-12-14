import clsx from "clsx";
import { ChevronDown } from "lucide-react";

function Button({
  label,
  icon,  
  showChevron = false,
  open = false,
  onClick,

  variant = "secondary",
  size = "md",
  disabled = false,

  className,
  ...props
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={clsx(
        // -------- base --------
        "inline-flex items-center gap-2 rounded-md font-medium",
        "transition-all duration-150",
        "active:scale-[0.97]",
        "disabled:opacity-50 disabled:cursor-not-allowed",

        // -------- focus (a11y) --------
        "focus-visible:outline focus-visible:outline-2",
        "focus-visible:outline-blue-500 focus-visible:outline-offset-2",

        // -------- sizes --------
        {
          "px-2 py-1 text-sm": size === "sm",
          "px-4 py-2 text-sm": size === "md",
          "px-5 py-2.5 text-base": size === "lg",
        },

        // -------- variants (light & dark mode) --------
        {
          // PRIMARY
          "bg-blue-600 text-white border border-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 dark:border-blue-500":
            variant === "primary" && !disabled,

          // SECONDARY
          "bg-gray-100 text-gray-700  hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700":
            variant === "secondary" && !disabled,

          // GHOST
          "bg-transparent text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800":
            variant === "ghost" && !disabled,
        },

        className
      )}
      {...props}
    >
      {/* left icon */}
      {icon && <span className="flex items-center">{icon}</span>}

      {/* label */}
      <span>{label}</span>

      {/* chevron */}
      {showChevron && (
        <ChevronDown
          size={12}
          className={clsx(
            "transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      )}
    </button>
  );
}

export default Button;
