import { useEffect, useState } from "react";
import AnimatingBackgroundLayout from "../components/AnimatingBackground";
import Games from "./Account/Tab/Games";
import AccountSettings from "./Account/Tab/Settings";
import Social from "./Account/Tab/Social";
import Profile from "./Account/Profile";

const Account = () => {
  const tabs = [
    { id: "profile", label: "Profile", content: <Profile /> },
    { id: "games", label: "Games", content: <Games /> },
    { id: "social", label: "Social", content: <Social /> },
    { id: "account-settings", label: "Settings", content: <AccountSettings /> },
  ];

  const [activeTab, setActiveTab] = useState(tabs[0].id);

  const currentTab = tabs.find((tab) => tab.id === activeTab);

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
  };

  useEffect(() => {
    const tabs = document.querySelectorAll(".tab-bar button");

    tabs.forEach((tab) => {
      tab.addEventListener("click", function () {
        tabs.forEach((t) => t.classList.remove("bg-amber-600"));
        this.classList.add("bg-amber-600");
      });
    });
  }, []);

  return (
    <AnimatingBackgroundLayout>
      {currentTab?.content}
      <div className="font-major w-full h-15 fixed bottom-0 shadow-md z-50 tab-bar flex justify-around animate-none hover:animate-none bg-gray-800 p-3 border-gray-600">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`text-white text-[15px] md:text-lg px-4  drop-shadow-sm ${
              tab.id === activeTab
                ? "bg-amber-600 animate-pulse"
                : "hover:bg-white/10"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </AnimatingBackgroundLayout>
  );
};

export default Account;
