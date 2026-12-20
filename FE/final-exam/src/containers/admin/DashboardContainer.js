import React from "react";
import DashboardHeader from "../../components/admin/dashboard/DashboardHeader";
import DashboardStatCards from "../../components/admin/dashboard/DashboardStatCard";
import DashboardNavTabs from "../../components/admin/dashboard/DashboardNavTabs";

function DashboardContainer() {
    return (
        <div className="dashboard-container p-3">
            <DashboardHeader />
            <DashboardStatCards />
            <DashboardNavTabs />
        </div>
    );
}

export default DashboardContainer;
