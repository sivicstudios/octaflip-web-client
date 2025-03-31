import {
  Connector,
  useAccount,
  useConnect,
  useDisconnect,
} from "@starknet-react/core";
import { useCallback, useEffect, useState } from "react";
import ControllerConnector from "@cartridge/connector/controller";
import CtrlrImg from "./../assets/images/ctrlr.png";
import UsernameCard from "./UsernameCard";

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
          <button onClick={() => disconnect()}>
            <UsernameCard text={username ? username : "Connected"} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <div className="flex">
        {connectors.map((connector) => (
          <button
            key={connector.id}
            onClick={() => connect(connector)}
            disabled={!connector.available()}
            className="flex flex-col justify-center items-center px-[10px] border-white rounded cursor-pointer hover:border-amber-400"
          >
            {!isWalletConnecting(connector.id) && (
              <img
                alt="connector-icon"
                height={45}
                width={45}
                src={`${connector?.icon}`}
              />
            )}

            {isWalletConnecting(connector.id) && (
              <div className="text-amber-400 text-[12px]">Connecting...</div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
