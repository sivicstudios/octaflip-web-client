import { LOCAL_KATANA, LOCAL_TORII } from "@dojoengine/core";
import { SessionPolicies } from "@cartridge/controller";
import { ENV_OPTIONS } from "../utils/constants";

const ENV: ENV_OPTIONS = import.meta.env.VITE_ENVIRONMENT;

// Local host
const LOCAL_URL = import.meta.env.VITE_LOCAL_URL;
const SEPOLIA_URL = import.meta.env.VITE_SEPOLIA_URL;
// Live deployment site
const LIVE_URL = import.meta.env.VITE_LIVE_URL;

const TORII_SEPOLIA_URL = import.meta.env.VITE_TORII_SEPOLIA_URL;
const TORII_RELEASE_URL = import.meta.env.VITE_TORII_RELEASE_URL;
const TORII_MAINNET_URL = import.meta.env.VITE_TORII_MAINNET_URL;

const RPC_SEPOLIA_URL = import.meta.env.VITE_RPC_SEPOLIA_URL;
const RPC_RELEASE_URL = import.meta.env.VITE_RPC_RELEASE_URL;
const RPC_MAINNET_URL = import.meta.env.VITE_RPC_MAINNET_URL;

const OCTAFLIP_SEPOLIA_WORLD_ADDRESS = import.meta.env
  .VITE_OCTAFLIP_SEPOLIA_WORLD_ADDRESS;
const OCTAFLIP_RELEASE_WORLD_ADDRESS = import.meta.env
  .VITE_OCTAFLIP_RELEASE_WORLD_ADDRESS;
const OCTAFLIP_MAINNET_WORLD_ADDRESS = import.meta.env
  .VITE_OCTAFLIP_MAINNET_WORLD_ADDRESS;

const OCTAFLIP_SEPOLIA_POLICIES_ADDRESS = import.meta.env
  .VITE_OCTAFLIP_SEPOLIA_POLICIES_ADDRESS;
const OCTAFLIP_MAINNET_POLICIES_ADDRESS = import.meta.env
  .VITE_OCTAFLIP_MAINNET_POLICIES_ADDRESS;

// Decide TORII URL. Defaults to LOCAL_TORII
const TORII_URL =
  ENV == ENV_OPTIONS.MAINNET
    ? TORII_MAINNET_URL
    : ENV == ENV_OPTIONS.SEPOLIA
    ? TORII_SEPOLIA_URL
    : ENV == ENV_OPTIONS.RELEASE
    ? TORII_RELEASE_URL
    : LOCAL_TORII;

// Decide RPC URL. Defaults to LOCAL_KATANA
const RPC_URL =
  ENV == ENV_OPTIONS.MAINNET
    ? RPC_MAINNET_URL
    : ENV == ENV_OPTIONS.SEPOLIA
    ? RPC_SEPOLIA_URL
    : ENV == ENV_OPTIONS.RELEASE
    ? RPC_RELEASE_URL
    : LOCAL_KATANA;

const OCTAFLIP_WORLD_ADDRESS =
  ENV == ENV_OPTIONS.MAINNET
    ? OCTAFLIP_MAINNET_WORLD_ADDRESS
    : ENV == ENV_OPTIONS.SEPOLIA
    ? OCTAFLIP_SEPOLIA_WORLD_ADDRESS
    : ENV == ENV_OPTIONS.RELEASE
    ? OCTAFLIP_RELEASE_WORLD_ADDRESS
    : null;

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
          name: "game_winner",
          entrypoint: "game_winner",
          description: "Decide game winner",
        },
        {
          name: "create_competitive_game",
          entrypoint: "create_competitive_game",
          description: "Create competitive game",
        },
        {
          name: "join_competitive_game",
          entrypoint: "join_competitive_game",
          description: "Join competitive game",
        },
        {
          name: "start_competitive_game",
          entrypoint: "start_competitive_game",
          description: "Start competitive game",
        },
        {
          name: "claim_tile_competitive",
          entrypoint: "claim_tile_competitive",
          description: "Claim tile in competitive game",
        },
        {
          name: "competitive_game_winner",
          entrypoint: "competitive_game_winner",
          description: "Get competitive game winner",
        },
        {
          name: "players_tiles_flipped",
          entrypoint: "players_tiles_flipped",
          description: "Get number of tiles flipped by player",
        },
        {
          name: "start_and_end_time",
          entrypoint: "start_and_end_time",
          description: "Get start and end time",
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
};
