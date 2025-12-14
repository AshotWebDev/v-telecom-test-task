import React, { useState, useRef, useEffect } from "react";
import { ArrowRight, Bell, ShoppingCart, Mail, UserCog } from "lucide-react";
import { notificationesData } from "../../../data/notificationesData";

function Notificationes() {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const icons = { ShoppingCart, Mail, UserCog };

  return (
    <div className="relative" ref={ref}>
      <div
        className="relative cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Bell className="text-black dark:text-white" />
        <span className="absolute -top-2 -right-2 bg-red-400 text-[11px] w-4 h-4 flex items-center justify-center rounded-full text-white">
          3
        </span>
      </div>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-14 right-0 bg-white dark:bg-[#2B3A4A] text-black dark:text-white p-4 rounded-md z-50 shadow-lg w-[300px]">
          <h2 className="text-[17px] font-semibold">Notificaciones (258)</h2>

          <div className="flex flex-col gap-3 h-[200px] pb-[50px] overflow-y-auto mt-5 scrollbar-custom">
            {notificationesData.map((item) => {
              const Icon = icons[item.icon];
              return (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-2"
                >
                  <div
                    className={`w-[35px] h-[35px] rounded-full border-2 ${item.iconBorderColor} flex items-center justify-center`}>
                    {Icon && <Icon className="w-[12px] h-[12px]" />}
                  </div>
                  <div className="flex flex-col gap-1 w-[80%]">
                    <h3 className="text-[14px] font-semibold">{item.title}</h3>
                    <span className="text-[12px] text-gray-600 dark:text-gray-400">
                      {item.description}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="absolute left-0 bottom-0 bg-white dark:bg-[#2B3A4A] py-2 border-t border-gray-300 dark:border-gray-600 w-full flex items-center justify-center gap-1 cursor-pointer text-black dark:text-white hover:text-violet-600 dark:hover:text-violet-400 transition-all duration-300">
            <ArrowRight size={14} />
            <span>Ver todas</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default Notificationes;
