import DashboardCard from "../../Ui/components/DashboardCard/DashboardCard";
import SearchBar from "../../Ui/components/SearchBar/SearchBar";
import DashboardTable from "../../Ui/components/DashboardTable/DashboardTable";

import VerticalBarChart from "../../Ui/components/Charts/VerticalBarChart";
import AreaChart from "../../Ui/components/Charts/AreaChart";

import { GoPeople } from "react-icons/go";
import { IoBookOutline } from "react-icons/io5";
import { SlGraduation } from "react-icons/sl";
import { FaArrowTrendUp } from "react-icons/fa6";

import React from "react";

function Dashboard() {
  let name = localStorage.getItem("name")
  return (
    <div className="w-full lg:ml-2">
      <div className="px-4 sm:px-8 lg:px-16 py-6">
        {/* 1 */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <SearchBar
              type={"text"}
              placeholder={"...Search"}
              style={
                "w-xl pl-10 pr-4 py-2  bg-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-stone-400 transition duration-200"
              }
            />
          </div>

          <div>
            <span className="text-xl font-medium mt-8">{name}</span>
          </div>
          
        </div>

        {/* 2*/}
        <div className="my-8">
          <h2 className="text-2xl sm:text-3xl font-semibold">
            {" "}
            Course Dashboard{" "}
          </h2>
          <p className="text-neutral-500 text-base sm:text-xl mt-2">
            Track your courses, students, and learning progress at a glance.
          </p>
        </div>

        {/* 3 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          <DashboardCard
            cardTitle={"Total Students"}
            cardIcon={<GoPeople />}
            cardNumbers={"2,847"}
            cardText={"+12.5% from last month"}
          />
          <DashboardCard
            cardTitle={"Active Courses"}
            cardIcon={<IoBookOutline />}
            cardNumbers={"24"}
            cardText={"+3 new this month"}
          />
          <DashboardCard
            cardTitle={"Course Completions"}
            cardIcon={<SlGraduation />}
            cardNumbers={"1,234"}
            cardText={"+18.2% from last month"}
          />
          <DashboardCard
            cardTitle={"Avg. Completion Rate"}
            cardIcon={<FaArrowTrendUp />}
            cardNumbers={"68.4%"}
            cardText={"+4.3% from last month"}
          />
        </div>

        {/* 4.charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-12">
          <div className="border rounded-3xl shadow-sm border-zinc-100 p-4">
            <h2 className="text-xl">Enrollment Trends</h2>
            <p className="text-sm text-neutral-500">
              Monthly enrollments and completions
            </p>{" "}
            <div className=" p-4  ">
              <div className="mt-4">
                <AreaChart />
              </div>
            </div>
          </div>

          <div className="border rounded-3xl shadow-sm border-zinc-100 p-4">
            <h2 className="text-xl font-medium">Weekly Activity</h2>
            <p className="text-sm text-neutral-500">
              Active students and lessons completed this week
            </p>
            <div className="mt-4">
              <VerticalBarChart />
            </div>
          </div>
        </div>

        {/* 5.table */}

        {/* 5. Table */}
        <div className="border rounded-3xl shadow-sm border-zinc-100 p-4 my-8 overflow-x-auto">
          <h2 className="text-2xl font-semibold mb-2">Course Overview</h2>
          <p className="mb-4 text-neutral-500">
            Performance metrics for your 5 courses
          </p>
          <DashboardTable />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
