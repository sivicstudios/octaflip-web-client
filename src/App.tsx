import { useNavigate } from "react-router";
import AnimatingBackgroundLayout from "./components/AnimatingBackground";
import MainButton from "./components/MainButton";
import SlidingTextBanner from "./components/SlidingTextBanner";
const App = () => {
  let navigate = useNavigate();

  return (
    <AnimatingBackgroundLayout>
      <SlidingTextBanner />

      <div className="flex flex-col w-full justify-start items-center pb-10 px-4">
        <MainButton
          text="New game"
          onClick={() => navigate("/new")}
          noFull={true}
        />
        <MainButton
          text="Join game"
          onClick={() => navigate("/join")}
          noFull={true}
        />
        <MainButton
          text="Leaderboard"
          onClick={() => navigate("/leaderboard")}
          noFull={true}
        />
        <div className="h-10"></div>
        <MainButton
          text="Account"
          onClick={() => navigate("/account")}
          noFull={true}
        />
        <MainButton
          text="Settings"
          onClick={() => navigate("/settings")}
          noFull={true}
        />
        <MainButton
          text="Get Help"
          onClick={() => navigate("/help")}
          noFull={true}
        />
      </div>
    </AnimatingBackgroundLayout>
  );
};

export default App;
