import React, { useContext } from "react";
import DropDown from "../../molecules/DropDawn/DropDawn";
import Button from "../../atoms/Button/Button";
import DropDownItem from "../../atoms/DropDawnItem/DropDawnItem";
import { ThemeContext } from "@/contexts/ThemeProvider";
import { Sun, Moon, Monitor } from "lucide-react"; // icons for dark, light, system
import { useSidebar } from "../../../contexts/SidebarContext";

function ModeSwitcher() {
  const { mode, setMode } = useContext(ThemeContext);
  const {isMobile} = useSidebar();

  // Available modes
  const modes = [
    { id: "light", label: "Light", icon: <Sun size={16} /> },
    { id: "dark", label: "Dark", icon: <Moon size={16} /> },
    { id: "system", label: "System", icon: <Monitor size={16} /> },
  ];

  return (
    <DropDown menuWidth="min-w-[100px]" menuPosition="right-0">
      {/* Trigger button */}
      <Button
        icon={modes.find((m) => m.id === mode)?.icon}
        label={isMobile ? "" : modes.find((m) => m.id === mode)?.label}
        variant="secondary"
        size="sm"
        showChevron
      />

      {/* Dropdown items */}
      {modes.map((m) => (
        <DropDownItem
          key={m.id}
          onClick={() => setMode(m.id)}
        >
          <div className="flex items-center gap-2">
            {m.icon}
            <span>{m.label}</span>
          </div>
        </DropDownItem>
      ))}
    </DropDown>
  );
}

export default ModeSwitcher;
