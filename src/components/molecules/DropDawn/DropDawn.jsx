import { useEffect, useRef, useState } from "react";

function DropDown({ children, menuWidth, menuPosition }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const trigger = children[0];
  const items = children.slice(1);

  const menuMinWidth = menuWidth || "min-w-[180px]"
  const menuPositionStyle = menuPosition || "left-0"

  
  

  return (
    <div ref={ref} className="relative inline-block">
      {/* Trigger button */}
      {trigger && typeof trigger === "object" && trigger.type && (
        <trigger.type
          {...trigger.props}
          open={open}
          onClick={() => setOpen((prev) => !prev)}
        />
      )}

      {/* Dropdown menu */}
      {open && (
        <ul
          className={`
            absolute ${menuPositionStyle} mt-2 ${menuMinWidth}
            rounded-md border border-gray-200
            dark:border-gray-700
            bg-white dark:bg-gray-900
            shadow-lg
            z-50
          `}
        >
          {items}
        </ul>
      )}
    </div>
  );
}

export default DropDown;
