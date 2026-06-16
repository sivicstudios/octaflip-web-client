import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "sonner";
import "./index.css";

import App from "./App.tsx";

// Dojo related imports
import { init, SchemaType } from "@dojoengine/sdk";
import { DojoSdkProvider } from "@dojoengine/sdk/react";
import { ApolloProvider } from "@apollo/client";

import "./index.css";
import { dojoConfig } from "../dojoConfig.ts";
import { StarknetProvider } from "./starknet-provider.tsx";
import { setupWorld } from "./dojo/typescript/contracts.gen.ts";
import { schema } from "./dojo/typescript/models.gen.ts";
import { HashRouter as BrowserRouter, Route, Routes } from "react-router";
import NewGame from "./pages/NewGame.tsx";
import JoinGame from "./pages/JoinGame.tsx";
import Board from "./components/Board";
import apollo_client from "./apollo-client";
import Game from "./pages/Game";
import JoinWithCode from "./pages/JoinWithCode";
import Claim from "./pages/Claim";
import IntroAnimation from "./pages/Intro.tsx";
import { SoundProvider } from "./context/sound-context.tsx";
import Account from "./pages/Account.tsx";
import Leaderboard from "./pages/Leaderboard.tsx";
import Help from "./pages/Help.tsx";
import GameSettings from "./pages/GameSettings.tsx";
import AnimatingBackgroundLayout from "./components/AnimatingBackground.tsx";

import { registerSW } from "virtual:pwa-register";
import OngoingGames from "./pages/OngoingGames.tsx";

registerSW(); // registers and auto-updates service worker

/**
 * Initializes and bootstraps the Dojo application.
 * Sets up the SDK, burner manager, and renders the root component.
 *
 * @throws {Error} If initialization fails
 */

async function main() {
  // const sdk = await init<SchemaType>(
  //   {
  //     client: {
  //       rpcUrl: dojoConfig.rpcUrl,
  //       toriiUrl: dojoConfig.toriiUrl,
  //       relayUrl: dojoConfig.relayUrl,
  //       worldAddress: dojoConfig.manifest.world.address,
  //     },
  //     domain: {
  //       name: "Octaflip",
  //       version: "1",
  //       chainId: "KATANA",
  //       revision: "1",
  //     },
  //   },
  //   // @ts-ignore
  //   schema
  // );

  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      {/* <ApolloProvider client={apollo_client}> */}
        {/* <DojoSdkProvider
          sdk={sdk}
          dojoConfig={dojoConfig}
          clientFn={setupWorld}
        > */}
          {/* <StarknetProvider> */}
            <SoundProvider>
              <BrowserRouter>
                <Routes>
                  <Route path="" element={<IntroAnimation />} />
                  <Route path="home" element={<App />} />
                  <Route path="new" element={<NewGame />} />
                  <Route path="join" element={<JoinGame />} />
                  <Route path="join/:gameId" element={<JoinWithCode />} />
                  <Route path="play/:gameId" element={<Board />} />
                  <Route path="game/:gameId" element={<Game />} />
                  <Route path="claim" element={<Claim />} />
                  <Route path="account" element={<Account />} />
                  <Route path="leaderboard" element={<Leaderboard />} />
                  <Route path="settings" element={<GameSettings />} />
                  <Route path="help" element={<Help />} />
                  <Route path="games/ongoing" element={<OngoingGames />} />
                </Routes>
                <Toaster
                  toastOptions={{
                    style: {
                      fontFamily: "Galindo, monospace",
                    },
                  }}
                />
              </BrowserRouter>
            </SoundProvider>
          {/* </StarknetProvider> */}
        {/* </DojoSdkProvider> */}
      {/* </ApolloProvider> */}
    </StrictMode>
  );
}

async function sub() {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <AnimatingBackgroundLayout showHeader={false}>
        <div className="text-white text-center w-full h-screen px-5 flex justify-center items-center flex-col gap-8">
          <p className="text-4xl lg:text-4xl">Oops 🙁 </p>
          <p>
            Seems like there is some connectivity issues. Try refreshing this page or check back later.
          </p>
          <p className="mt-5 text-xs text-amber-300 text-center">
            If this issue persists for a long time, contact us on{" "}
            <a className="underline" href="https://x.com/octaflip">
              X
            </a>{" "}
            or{" "}
            <a className="underline" href="https://t.me/+22AAJe0f6B9hN2E0">
              Telegram
            </a>
          </p>
        </div>
      </AnimatingBackgroundLayout>
    </StrictMode>
  );
}

main().catch(async (error) => {
  await sub();
  console.error("Failed to initialize the application:", error);
});
