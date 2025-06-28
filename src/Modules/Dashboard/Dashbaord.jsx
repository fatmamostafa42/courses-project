import React, { useState, useEffect } from "react";
import ProgrammeCards from "../../Ui/components/ProgrammeCards/ProgrammeCards";

const Dashbaord = () => {
  const data = [
    {
      tab: "Profile",
      products: [{ title: "rana" }],
    },
    {
      tab: "Dashboard",
      products: [{ title: "rana2" }, { title: "rana3" }],
    },
    {
      tab: "Settings",
      products: [{ title: "rana2" }, { title: "rana3" }],
    },
  ];

  // Set default tab and its products on mount
  const [tab, setTab] = useState("Profile");
  const [products, setProducts] = useState([]);

  const showData = (item) => {
    setTab(item.tab);
    const filteredData = data.find((dataItem) => dataItem.tab === item.tab);
    setProducts(filteredData.products);
  };
  useEffect(() => {
    const intialData = data.find((item) => item.tab === "Profile")?.products;
    setProducts(intialData);
  }, []);

  return (
    <div>
      <div className="mb-4 border-b border-gray-200 dark:border-gray-700">
        <ul
          className="flex flex-wrap -mb-px text-sm font-medium text-center"
          role="tablist"
        >
          {data.map((item, index) => (
            <li className="me-2" role="presentation" key={index}>
              <button
                className={`inline-block p-4 border-b-2 rounded-t-lg ${
                  tab === item.tab
                    ? "text-purple-600 border-purple-600"
                    : "border-transparent text-gray-500 hover:text-gray-600"
                }`}
                onClick={() => showData(item)}
              >
                {item.tab}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div id="default-styled-tab-content">
        {products.map((product, index) => (
          <div key={index}>{product.title}</div>
        ))}
      </div>
      <main className="min-h-screen bg-gray-100">
        <ProgrammeCards />
      </main>
    </div>
  );
};

export default Dashbaord;
