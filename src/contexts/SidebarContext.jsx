import { createContext, useState, useContext, useEffect } from "react";

const SidebarContext = createContext();

export function SidebarProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false); 
  const [isMobileOpen, setIsMobileOpen] = useState(false); 
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    if (isMobile) {
      setIsMobileOpen(prev => !prev);
    } else {
      setIsOpen(prev => !prev);
    }
  };

  let sidebarWidth;
  let logoWidth;
  if (isMobile) {
    sidebarWidth = isMobileOpen ? "w-20" : "w-0";
    logoWidth = "w-20"
  } else {
    sidebarWidth = isOpen ? "w-64" : "w-20";
    logoWidth = isOpen ? "w-64" : "w-20"
  }

  

  return (
    <SidebarContext.Provider value={{ isOpen, toggleSidebar, sidebarWidth, isMobile, logoWidth }}>
      {children}
    </SidebarContext.Provider>  
  );
}

export const useSidebar = () => useContext(SidebarContext);
