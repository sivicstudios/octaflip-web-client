import { AccountInterface, Contract, RpcProvider } from "starknet";
import { CONFIG } from "../../config";

export const RPC_PROVIDER = new RpcProvider({
  nodeUrl: CONFIG.RPC_MAINNET_URL,
});

export const getERC20Contract = async (
  tokenAddress: string,
  account?: AccountInterface
) => {
  const { abi: ERC20_ABI } = await RPC_PROVIDER.getClassAt(tokenAddress);

  if (ERC20_ABI === undefined) {
    throw new Error("no ERC721 abi");
  }

  let contract = new Contract(ERC20_ABI, tokenAddress, RPC_PROVIDER);

  if (account) {
    contract.connect(account);
    return contract;
  }

  return contract;
};
