export enum ENV_OPTIONS {
  MAINNET = "mainnet",
  SEPOLIA = "sepolia",
  RELEASE = "release",
  LOCAL = "local",
}

export enum TILE_COLOR {
  YELLOW = "yellow",
  GREEN = "green",
  NONE = "none",
}

export enum GAME_HOUSE {
  GREEN = "GREEN",
  YELLOW = "YELLOW",
}

export enum HEX_GAME_HOUSE {
  GREEN = "0x475245454e",
  YELLOW = "0x59454c4c4f57",
}

export enum GAME_STATUS {
  WAITING = "WAITING",
  ONGOING = "ONGOING",
  ENDED = "ENDED",
}

export const RELEASE_TORII_URL =
  "https://api.cartridge.gg/x/octaflipdev1/torii";
export const RELEASE_RPC_URL = "https://api.cartridge.gg/x/octaflipdev1/katana";

export const DELAY_MILLISECONDS = 3500; // 3.5 seconds

export const QUERY_LIMIT = 1000000;

export const ONE_HOUR_IN_SECONDS = 3600;
export const FIVE_MINUTES_IN_SECONDS = 300;

export const GAME_PLAY_DURATION_IN_SECONDS = FIVE_MINUTES_IN_SECONDS; // 5 minutes

export const GRID_SIZE = 8;

export const USDT_TOKEN_ADDRESS =
  "0x068f5c6a61780768455de69077e07e89787839bf8166decfbf92b645209c0fb8";

export const USDC_TOKEN_ADDRESS =
  "0x053c91253bc9682c04929ca02ed00b3e423f6710d2ee7e0d5ebb06f3ecf368a8";

export const OCTAFLIP_GAMEACTIONS_TAG = "octa_flip-GameActions";

export const RAMDOM_USERNAMES = [
  "FlipFury",
  "TileTitan",
  "PixelPhantom",
  "GridGladiator",
  "Flipzord9000",
  "ShadowFlipper",
  "DominoWarlord",
  "TapNTrap",
  "HexaHero",
  "RapidRaster",
  "ClaimCraze",
  "TileSniperX",
  "ZapFlare",
  "ZoneCrusher",
  "BoardBlazer",
  "TileTactix",
  "EpicFlipsOnly",
  "GridOverlord",
  "NeoTileMaster",
  "FlipKnight",
];

export const TRANSACTION_EXECUTION_ERROR = {
  // Player Errors
  "Username cannot be 0": "Invalid username",
  "Username already taken": "Username already taken by another player",
  "Username already created": "You have already created a username",
  "Player not registered": "Player not registered",

  // Game errors
  "Invalid game session": "Invalid game session",
  "Game does not exist": "Game does not exist",
  "Game not in session": "Time has passed or game not in session",
  "Already joined": "Already joined",
  "Atleast two players": "Need one more player to start the game",
  "Invalid caller": "Invalid or unauthorised caller",
  "Game has not started": "Game has not started",
  "Game is not ongoing": "Game is not ongoing",
  "X is out of bounds": "X is out of bounds",
  "Y is out of bounds": "Y is out of bounds",
  "Player not in game": "You are not in this game",
};
