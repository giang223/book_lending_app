import React, { useState } from "react";
import classnames from "classnames";
import { Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";
import UserAnalyticsTab from "./tabs/UserAnalyticsTab";
import BorrowAnalyticsTab from "./tabs/BorrowAnalyticsTab";
import OverdueAnalyticsTab from "./tabs/OverdueAnalyticsTab";
import TimelineAnalyticsTab from "./tabs/TimelineAnalyticsTab";

function DashboardNavTabs() {
    const [activeTab, setActiveTab] = useState("1");

    const toggleTab = (tab) => {
        if (activeTab !== tab) setActiveTab(tab);
    };

    return (
        <div className="dashboard-tabs-container bg-white p-3 rounded-3 shadow-sm">
            <Nav tabs className="border-bottom-0 mb-3">
                <NavItem>
                    <NavLink
                        className={classnames(
                            { active: activeTab === "1" },
                            "fw-semibold cursor-pointer",
                        )}
                        onClick={() => toggleTab("1")}
                        style={{ cursor: "pointer" }}
                    >
                        Người Dùng
                    </NavLink>
                </NavItem>
                <NavItem>
                    <NavLink
                        className={classnames(
                            { active: activeTab === "2" },
                            "fw-semibold cursor-pointer",
                        )}
                        onClick={() => toggleTab("2")}
                        style={{ cursor: "pointer" }}
                    >
                        Mượn - Trả
                    </NavLink>
                </NavItem>
                <NavItem>
                    <NavLink
                        className={classnames(
                            { active: activeTab === "3" },
                            "fw-semibold cursor-pointer",
                        )}
                        onClick={() => toggleTab("3")}
                        style={{ cursor: "pointer" }}
                    >
                        Danh sách quá hạn
                    </NavLink>
                </NavItem>
                <NavItem>
                    <NavLink
                        className={classnames(
                            { active: activeTab === "4" },
                            "fw-semibold cursor-pointer",
                        )}
                        onClick={() => toggleTab("4")}
                        style={{ cursor: "pointer" }}
                    >
                        Dòng Thời Gian
                    </NavLink>
                </NavItem>
            </Nav>

            <TabContent activeTab={activeTab}>
                <TabPane tabId="1">
                    <UserAnalyticsTab />
                </TabPane>

                <TabPane tabId="2">
                    <BorrowAnalyticsTab />
                </TabPane>

                <TabPane tabId="3">
                    <OverdueAnalyticsTab />
                </TabPane>

                <TabPane tabId="4">
                    <TimelineAnalyticsTab />
                </TabPane>
            </TabContent>
        </div>
    );
}

export default DashboardNavTabs;
