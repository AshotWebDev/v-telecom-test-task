import React from "react";
import DashboardHeader from "@/components/organisms/DashboardHeader/DashboardHeader";
import StatisticCardList from "@/components/organisms/StatisticCardList/StatisticCardList";
import MainLayout from "@/components/templates/AdminLayout/AdminLayout";
import ChartSection from "@/components/organisms/ChartSection/ChartSection";
import LatestOrders from "@/components/organisms/LatestOrders/LatestOrders";
import LatestTransactions from "@/components/organisms/LatestTransactions/LatestTransactions";
function DashboardPage() {
  return (
    <div>
      <MainLayout>
        <DashboardHeader />
        <StatisticCardList />
        <ChartSection />
        <div className="pt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <LatestOrders />
          <LatestTransactions />
        </div>
      </MainLayout>
    </div>
  );
}

export default DashboardPage;
