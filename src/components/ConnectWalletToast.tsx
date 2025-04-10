import { Connector, useAccount, useConnect } from "@starknet-react/core";
import { useCallback, useEffect, useState } from "react";
import { useDojoSDK } from "@dojoengine/sdk/react";
import ControllerConnector from "@cartridge/connector/controller";
import { getEvents } from "@dojoengine/utils";
import { toast } from "sonner";
import { parseError } from "../utils/helpers";

export function ConnectWalletToast({ id }) {
  const { connectAsync, connectors } = useConnect();
  const { address, account } = useAccount();
  const [pendingConnectorId, setPendingConnectorId] = useState<
    string | undefined
  >(undefined);

  const controller = connectors[0] as ControllerConnector;

  const { client } = useDojoSDK();

  useEffect(() => {
    if (!address || !account || typeof controller.username != "function")
      return;

    controller.username()?.then(async (username) => {
      try {
        const usernameOfAddress =
          await client.GameActions.getUsernameFromAddress(address);

        if (parseInt(usernameOfAddress) !== 0) return;

        const { transaction_hash } = await client.GameActions.createNewPlayer(
          account,
          username
        );

        getEvents(
          await account.waitForTransaction(transaction_hash, {
            retryInterval: 100,
          })
        );

        const tx: any = await account.getTransactionReceipt(transaction_hash);

        if (!tx.isSuccess()) toast.error("Failed to create username");

        toast.success("Created username successfully");
      } catch (error) {
        if (parseError(error)) toast.error(parseError(error));
      }
    });
  }, [address, account, controller]);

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

  return (
    <div className=" font-major flex rounded-lg bg-white shadow-lg ring-1 ring-black/5 w-full md:max-w-[364px] items-center p-4">
      <div className="flex flex-1 items-center">
        <div className="w-full">
          <p className="text-sm font-medium text-gray-900">
            You are not logged in
          </p>
        </div>
      </div>
      <div className="ml-5 shrink-0 rounded-md text-sm font-medium text-slate-600 hover:text-slate-500 focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:outline-hidden">
        <button
          className="rounded cursor-pointer bg-indigo-50 px-3 py-1 text-sm font-semibold text-slate-600 hover:bg-indigo-200"
          onClick={() => {
            connect(connectors[0]);
            toast.dismiss(id);
          }}
          disabled={!connectors[0].available()}
        >
          Proceed to login
        </button>
      </div>
    </div>
  );
}
