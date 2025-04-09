import { useEffect, useState } from "react";
import AnimatingBackgroundLayout from "../components/AnimatingBackground";
import GameSummary from "./Game/Tabs/Summary";
import GamePlayers from "./Game/Tabs/Players";
import GameEvents from "./Game/Tabs/Events";

const Game = () => {
  const tabs = [
    { id: "stats", label: "Stats", content: <GameSummary /> },
    { id: "players", label: "Players", content: <GamePlayers /> },
    { id: "events", label: "Event Logs", content: <GameEvents /> }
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
      <div className="font-major w-full h-15 fixed bottom-0 shadow-md z-50 tab-bar flex justify-around animate-none hover:animate-none bg-gray-800  border-gray-600">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`text-white text-[15px] md:text-lg w-full  drop-shadow-sm ${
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

export default Game;
