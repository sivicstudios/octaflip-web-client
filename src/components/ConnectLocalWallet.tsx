import {
  Connector,
  useAccount,
  useConnect,
  useDisconnect,
} from "@starknet-react/core";
import { useCallback, useEffect, useState } from "react";
import { useDojoSDK } from "@dojoengine/sdk/react";
import { toast } from "sonner";
import { getEvents } from "@dojoengine/utils";
import { getRandomUsername, parseError } from "../utils/helpers";

export function ConnectLocalWallet() {
  const { connectAsync, connectors } = useConnect();
  const { address, account } = useAccount();
  const { disconnect } = useDisconnect();
  const [pendingConnectorId, setPendingConnectorId] = useState<
    string | undefined
  >(undefined);

  // const { client } = useDojoSDK();

  let username = getRandomUsername();

  useEffect(() => {
    if (!address || !account) return;

    // const createUsername = async () => {
    //   try {
    //     const usernameOfAddress =
    //       await client.GameActions.getUsernameFromAddress(address);

    //     if (parseInt(usernameOfAddress) !== 0) return;

    //     const { transaction_hash } = await client.GameActions.createNewPlayer(
    //       account,
    //       username
    //     );

    //     getEvents(
    //       await account.waitForTransaction(transaction_hash, {
    //         retryInterval: 100,
    //       })
    //     );

    //     const tx: any = await account.getTransactionReceipt(transaction_hash);

    //     if (!tx.isSuccess()) throw tx;

    //     toast.success("Created username successfully");
    //   } catch (error) {
    //     if (parseError(error)) toast.error(parseError(error));
    //   }
    // };

    // createUsername();
  }, [address]);

  const connect = useCallback(
    async (connector: Connector) => {
      setPendingConnectorId(connector.id);
      try {
        await connectAsync({ connector });
      } catch (error) {
        console.error(error);
      }
      setPendingConnectorId(undefined);
    },
    [connectAsync]
  );

  function isWalletConnecting(connectorId: string) {
    return pendingConnectorId === connectorId;
  }

  if (undefined !== address) {
    return (
      <div className="mb-6">
        <div style={{ display: "flex", gap: "1rem" }}>
          <button
            onClick={() => disconnect()}
            className="text-white border border-white p-3"
          >
            Disconnect
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-6">
      <h2 className="text-white">Connect Wallet</h2>
      <div style={{ display: "flex", gap: "1rem" }}>
        {}
        {connectors.map((connector) => (
          <button
            key={connector.id}
            onClick={() => connect(connector)}
            disabled={!connector.available()}
            className="text-white border border-white p-3"
          >
            {connector.name}
            {isWalletConnecting(connector.id) && "Connecting"}
          </button>
        ))}
      </div>
    </div>
  );
}
