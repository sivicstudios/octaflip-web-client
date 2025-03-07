import { createDojoConfig } from "@dojoengine/core";

import manifestDev from "./manifests/manifest_dev.json";
import manifestSepolia from "./manifests/manifest_sepolia.json";
import manifestRelease from "./manifests/manifest_release.json";
import manifestMainnet from "./manifests/manifest_mainnet.json";
import { CONFIG } from "./src/config";
import { ENV_OPTIONS } from "./src/utils/constants";

export const dojoConfig = createDojoConfig({
  manifest:
    CONFIG.ENV == ENV_OPTIONS.MAINNET
      ? manifestMainnet
      : CONFIG.ENV == ENV_OPTIONS.SEPOLIA
      ? manifestSepolia
      : CONFIG.ENV == ENV_OPTIONS.RELEASE
      ? manifestRelease
      : manifestDev,
  toriiUrl: CONFIG.TORII_URL,
  rpcUrl: CONFIG.RPC_URL,
});
