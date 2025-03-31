import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ToastContainer } from "react-toastify";
import "./index.css";

import App from "./App.tsx";

// Dojo related imports
import { init, SchemaType } from "@dojoengine/sdk";
import { DojoSdkProvider } from "@dojoengine/sdk/react";
// import { SchemaType, schema } from "./typescript/models.gen.ts";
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

/**
 * Initializes and bootstraps the Dojo application.
 * Sets up the SDK, burner manager, and renders the root component.
 *
 * @throws {Error} If initialization fails
 */
async function main() {
  const sdk = await init<SchemaType>(
    {
      client: {
        rpcUrl: dojoConfig.rpcUrl,
        toriiUrl: dojoConfig.toriiUrl,
        relayUrl: dojoConfig.relayUrl,
        worldAddress: dojoConfig.manifest.world.address,
      },
      domain: {
        name: "Octaflip",
        version: "1",
        chainId: "KATANA",
        revision: "1",
      },
    },
    schema
  );

  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <ApolloProvider client={apollo_client}>
        <DojoSdkProvider
          sdk={sdk}
          dojoConfig={dojoConfig}
          clientFn={setupWorld}
        >
          <StarknetProvider>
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
                </Routes>
                <ToastContainer className="font-black" />
              </BrowserRouter>
            </SoundProvider>
          </StarknetProvider>
        </DojoSdkProvider>
      </ApolloProvider>
    </StrictMode>
  );
}

main().catch((error) => {
  console.error("Failed to initialize the application:", error);
});
