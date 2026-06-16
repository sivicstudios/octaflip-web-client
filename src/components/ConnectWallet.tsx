// import { Connector, useAccount, useConnect } from "@starknet-react/core";
// import { useCallback, useEffect, useState } from "react";
// import { useDojoSDK } from "@dojoengine/sdk/react";
// import ControllerConnector from "@cartridge/connector/controller";
// import UsernameCard from "./UsernameCard";
// import { getEvents } from "@dojoengine/utils";
// import { toast } from "sonner";
// import { parseError } from "../utils/helpers";

// export function ConnectWallet({loginText}: {loginText?: string}) {
//   // const { connectAsync, connectors } = useConnect();
//   const { address, account } = useAccount();
//   const [pendingConnectorId, setPendingConnectorId] = useState<
//     string | undefined
//   >(undefined);

//   const controller = connectors[0] as ControllerConnector;
//   const [username, setUsername] = useState<string>();

//   const { client } = useDojoSDK();

//   useEffect(() => {
//     if (!address || !account || typeof controller.username != "function") return;

//     controller.username()?.then(async (username) => {
//       setUsername(username);

//       try {
//         const usernameOfAddress =
//           await client.GameActions.getUsernameFromAddress(address);

//         if (parseInt(usernameOfAddress) !== 0) return;


//         const { transaction_hash } = await client.GameActions.createNewPlayer(
//           account,
//           username
//         );

//         getEvents(
//           await account.waitForTransaction(transaction_hash, {
//             retryInterval: 100,
//           })
//         );

//         const tx: any = await account.getTransactionReceipt(transaction_hash);

//         if (!tx.isSuccess()) throw tx;

//         toast.success("Username created successfully");
//       } catch (error) {
//        if (parseError(error)) toast.error(parseError(error));
//       }
//     });
//   }, [address, account, controller]);

//   const connect = useCallback(
//     async (connector: Connector) => {
//       setPendingConnectorId(connector.id);
//       try {
//         await connectAsync({ connector });
//       } catch (error) {
//         console.error(error);
//       }
//       setPendingConnectorId(undefined);
//     },
//     [connectAsync]
//   );

//   function isWalletConnecting(connectorId: string) {
//     return pendingConnectorId === connectorId;
//   }

//   if (undefined !== address) {
//     return (
//       <div className="">
//         <div style={{ display: "flex", gap: "1rem" }}>
//           <UsernameCard text={username ? username : "Connected"} />
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="flex flex-col items-center">
//       <div className="flex">
//         {connectors.map((connector) => (
//           <button
//             key={connector.id}
//             onClick={() => connect(connector)}
//             disabled={!connector.available()}
//             className="flex flex-col justify-center items-center px-[10px] border-white rounded cursor-pointer hover:border-amber-400"
//           >
//             {!isWalletConnecting(connector.id) && (
//               <div className="animate-bounce">{loginText ? loginText: "Login"}</div>
//             )}

//             {isWalletConnecting(connector.id) && (
//               <div className="text-amber-400 text-[12px]">Login...</div>
//             )}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }
