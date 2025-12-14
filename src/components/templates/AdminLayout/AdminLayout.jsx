import Header from "../../organisms/Header/Header";
import SideBar from "../../organisms/Sidebar/SideBar";
import { useSidebar } from "../../../contexts/SidebarContext";
import Footer from "../../organisms/Footer/Footer";

const MainLayout = ({ children }) => {
  const { sidebarWidth, isMobile } = useSidebar();

  const marginLeft = isMobile
    ? "ml-0"
    : sidebarWidth === "w-64"
    ? "ml-64"
    : "ml-20";

  return (
    <div className="bg-gray-50 min-h-screen dark:bg-gray-900">
      <Header />
      <SideBar />

      <section
        className={`pt-20 px-6 pb-6 transition-all duration-300 ${marginLeft} bg-zinc-100 dark:bg-[#1F2431]`}
      >
        {children}
      </section>
      <Footer />
    </div>
  );
};

export default MainLayout;
