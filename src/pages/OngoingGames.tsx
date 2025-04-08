import React from "react";
import AnimatingBackgroundLayout from "../components/AnimatingBackground";
import UnderConstruction from "../components/UnderConstruction";

const OngoingGames = () => {
  return (
    <AnimatingBackgroundLayout>
      <UnderConstruction title="Ongoing games" />
    </AnimatingBackgroundLayout>
  );
};

export default OngoingGames;
