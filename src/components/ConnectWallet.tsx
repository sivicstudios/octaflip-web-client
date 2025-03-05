import {
  Connector,
  useAccount,
  useConnect,
  useDisconnect,
} from "@starknet-react/core";
import { useCallback, useEffect, useState } from "react";
import ControllerConnector from "@cartridge/connector/controller";
import CtrlrImg from "./../assets/images/ctrlr.png";

export function ConnectWallet() {
  const { connectAsync, connectors } = useConnect();
  const { address } = useAccount();
  const { disconnect } = useDisconnect();
  const [pendingConnectorId, setPendingConnectorId] = useState<
    string | undefined
  >(undefined);

  const controller = connectors[0] as ControllerConnector;
  const [username, setUsername] = useState<string>();

  useEffect(() => {
    if (!address) return;
    controller.username()?.then((n) => setUsername(n));
  }, [address, controller]);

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
      <div className="">
        <div style={{ display: "flex", gap: "1rem" }}>
          <button
            onClick={() => disconnect()}
            className="text-amber-400 border font-black cursor-pointer border-amber-400 p-3 rounded "
          >
            {username ? username : "Connected"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-white font-black">Connect</h2>
      <div className="flex">
        {connectors.map((connector) => (
          <button
            key={connector.id}
            onClick={() => connect(connector)}
            disabled={!connector.available()}
            className="text-white border flex flex-col justify-center items-center px-[10px] border-white rounded cursor-pointer hover:border-amber-400"
          >
            <img
              alt="connector-icon"
              height={60}
              width={60}
              src={`${connector?.icon}`}
            />
            {isWalletConnecting(connector.id) && (
              <div className="text-amber-400 font-black">Connecting...</div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
