import React, { useContext } from "react";
import { useSidebar } from "@/contexts/SidebarContext";
import { sidebarMenu } from "@/data/sidebarMenu";
import SidebarItem from "@/components/atoms/SideBarItem/SideBarItem";
import logo_lg_light from "/assets/images/logos/logo_lg_light.png";
import logo_sm from "/assets/images/logos/logo_sm.png";
import logo_lg_dark from "/assets/images/logos/logo_lg_dark.png";
import { ThemeContext } from "@/contexts/ThemeProvider";

function SideBar() {
  const { sidebarWidth, logoWidth, isOpen, isMobile } = useSidebar();
  const { mode } = useContext(ThemeContext);

  return (
    <aside
      className={`
        fixed z-50 top-0 left-0 h-screen text-white transition-all     
      `}
    >
      {/* Logo section */}
      <div
        className={`
          flex items-center justify-center
          h-16  bg-white dark:bg-[#2B3A4A]
          duration-300
          shadow-sm
          relative z-10
          ${logoWidth}
        `}
      >

        {
          isOpen ? (
            <a href="#">
              <img src={mode === "light" ? logo_lg_dark : logo_lg_light} alt="logo" className="w-[70px] h-[19px]" />          
             </a>
          ) : (
            <a href="#">
              <img src={logo_sm} alt="logo" className="w-[30px] h-[30px]" />
             </a>
          )
        }
      </div>

      <nav
        className={`pt-4 ${sidebarWidth} h-[calc(100vh-4rem)] overflow-y-auto duration-300 scrollbar-custom bg-white dark:bg-[#2B3A4A]`}
      >
        {sidebarMenu.map((section) => (
          <div key={section.section} className="mb-8 px-3">
           { !isMobile && isOpen && <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3 block">
              {section.section}
            </span>}

            <ul className="space-y-1">
              {section.items.map((item) => (
                <SidebarItem key={item.key} item={item} />
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}

export default SideBar;
