import { LOCAL_KATANA, LOCAL_TORII } from "@dojoengine/core";
// @ts-ignore
import { SessionPolicies } from "@cartridge/controller";
import { ENV_OPTIONS, OCTAFLIP_GAMEACTIONS_TAG } from "../utils/constants";
import manifestSepolia from "../../manifests/manifest_sepolia.json";
import manifestMainnet from "../../manifests/manifest_mainnet.json";

const ENV: ENV_OPTIONS = import.meta.env.VITE_ENVIRONMENT;

// Local host
const LOCAL_URL = import.meta.env.VITE_LOCAL_URL;
const SEPOLIA_URL = import.meta.env.VITE_SEPOLIA_URL;
// Live deployment site
const LIVE_URL = import.meta.env.VITE_LIVE_URL;

const TORII_SEPOLIA_URL = import.meta.env.VITE_TORII_SEPOLIA_URL;
const TORII_MAINNET_URL = import.meta.env.VITE_TORII_MAINNET_URL;

const RPC_SEPOLIA_URL = import.meta.env.VITE_RPC_SEPOLIA_URL;
const RPC_MAINNET_URL = import.meta.env.VITE_RPC_MAINNET_URL;

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const OCTAFLIP_SEPOLIA_POLICIES_ADDRESS = manifestSepolia.contracts.find(
  (contract) => contract.tag === OCTAFLIP_GAMEACTIONS_TAG
)?.address;

const OCTAFLIP_MAINNET_POLICIES_ADDRESS = manifestMainnet.contracts.find(
  (contract) => contract.tag === OCTAFLIP_GAMEACTIONS_TAG
)?.address;

// Decide TORII URL. Defaults to LOCAL_TORII
const TORII_URL =
  ENV == ENV_OPTIONS.MAINNET
    ? TORII_MAINNET_URL
    : ENV == ENV_OPTIONS.SEPOLIA
    ? TORII_SEPOLIA_URL
    : LOCAL_TORII;

// Decide RPC URL. Defaults to LOCAL_KATANA
const RPC_URL =
  ENV == ENV_OPTIONS.MAINNET
    ? RPC_MAINNET_URL
    : ENV == ENV_OPTIONS.SEPOLIA
    ? RPC_SEPOLIA_URL
    : LOCAL_KATANA;

const OCTAFLIP_POLICIES_ADDRESS =
  ENV == ENV_OPTIONS.MAINNET
    ? OCTAFLIP_MAINNET_POLICIES_ADDRESS
    : ENV == ENV_OPTIONS.SEPOLIA
    ? OCTAFLIP_SEPOLIA_POLICIES_ADDRESS
    : null;

const APP_URL =
  ENV == ENV_OPTIONS.MAINNET
    ? LIVE_URL
    : ENV == ENV_OPTIONS.SEPOLIA
    ? SEPOLIA_URL
    : LOCAL_URL;

const POLICIES: SessionPolicies = {
  contracts: {
    [OCTAFLIP_POLICIES_ADDRESS]: {
      methods: [
        {
          name: "create_game",
          entrypoint: "create_game",
          description: "Create a new game",
        },
        {
          name: "join_game",
          entrypoint: "join_game",
          description: "Join existing game",
        },
        {
          name: "start_game",
          entrypoint: "start_game",
          description: "Start game play",
        },
        {
          name: "claim_tile",
          entrypoint: "claim_tile",
          description: "Claim tile",
        },
        {
          name: "create_new_player",
          entrypoint: "create_new_player",
          description: "Create new player",
        },
      ],
    },
  },
};

export const CONFIG = {
  ENV,
  APP_URL,
  GRAPHQL_ENDPOINT: `${TORII_URL}/graphql`,
  TORII_URL,
  RPC_URL, // Recommended. Decides which RPC URL based on environment
  RPC_MAINNET_URL,
  RPC_SEPOLIA_URL,
  POLICIES,
  BACKEND_URL
};
