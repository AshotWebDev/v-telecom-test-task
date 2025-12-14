import React from "react";
import { useSidebar } from "@/contexts/SidebarContext";
import { Maximize, Menu } from "lucide-react";
import DropDown from "@/components/molecules/DropDawn/DropDawn";
import Button from "@/components/atoms/Button/Button";
import DropDownItem from "@/components/atoms/DropDawnItem/DropDawnItem";
import SearchInput from "@/components/atoms/SearchInput/SearchInput";
import LanguageSwitcher from "@/components/molecules/LanguageSwitcher/LanguageSwitcher";
import Notificationes from "@/components/molecules/Notificationes/Notificationes";
import Avatar from "@/components/atoms/Avatar/Avatar";
import avatarImg from "/assets/images/avatars/user-avatar.jpg";
import ModeSwitcher from "../../molecules/ModeSwitcher/ModeSwitcher";

function Header() {
  const { sidebarWidth, toggleSidebar } = useSidebar();

  const leftSpace = sidebarWidth === "w-64" ? "left-64" : "left-20";

  const maximizeScreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      document.documentElement.requestFullscreen();
    }
  };

  return (
    <header
      className={`fixed top-0 ${leftSpace} z-50 right-0 h-16 bg-white dark:bg-[#2B3A4A] shadow-sm text-white flex items-center justify-between px-4 md:px-6 transition-all duration-300`}
    >
      <div className="flex items-center gap-3">
        <button onClick={toggleSidebar} className="cursor-pointer">
          <Menu className="text-black dark:text-white" />
        </button>

        <div className="hidden lg:block">
          <DropDown>
            <Button label="Create" variant="secondary" size="sm" showChevron />

            <DropDownItem>Action</DropDownItem>
            <DropDownItem>Another action</DropDownItem>
            <DropDownItem>Something else here</DropDownItem>
          </DropDown>
        </div>
      </div>

      <div className="flex items-center gap-4 lg:gap-6 ">
        <SearchInput />
        <div className="hidden lg:block">
          <LanguageSwitcher />
        </div>
        <Maximize
          size={16}
          className="text-black dark:text-white cursor-pointer hidden lg:block"
          onClick={maximizeScreen}
        />
        <Notificationes />
        <Avatar image={avatarImg} />
        <ModeSwitcher />
      </div>
    </header>
  );
}

export default Header;
