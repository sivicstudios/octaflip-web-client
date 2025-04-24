import React, { useEffect, useState } from "react";
import AnimatingBackgroundLayout from "../../../components/AnimatingBackground";
import UnderConstruction from "../../../components/UnderConstruction";
import { useLazyQuery } from "@apollo/client";
import { QUERY_PLAYERS_IN_SPECIFIC_HOUSE_IN_GAME } from "../../../utils/queries";
import { HEX_GAME_HOUSE } from "../../../utils/constants";
import { useParams } from "react-router";
import { addAddressPadding, shortString } from "starknet";
import { useDojoSDK } from "@dojoengine/sdk/react";
import Loading from "../../../components/Loading";
import { useAccount, useExplorer } from "@starknet-react/core";
import { copyToClipboard } from "../../../utils/helpers";

const GamePlayers = () => {
  const { gameId } = useParams();

  const { client } = useDojoSDK();
  const { address } = useAccount();
  const explorer = useExplorer();

  const [loadingPageData, setLoadingPageData] = useState(false);
  const [playersInGreenHouse, setPlayersInGreenHouse] = useState([]);
  const [playersInYellowHouse, setPlayersInYellowHouse] = useState([]);

  const [queryPlayersInGreenHouse, {}] = useLazyQuery(
    QUERY_PLAYERS_IN_SPECIFIC_HOUSE_IN_GAME,
    {
      variables: { gameId, color: HEX_GAME_HOUSE.GREEN },
    }
  );

  const [queryPlayersInYellowHouse, {}] = useLazyQuery(
    QUERY_PLAYERS_IN_SPECIFIC_HOUSE_IN_GAME,
    {
      variables: { gameId, color: HEX_GAME_HOUSE.YELLOW },
    }
  );

  useEffect(() => {
    const loadPageData = async () => {
      setLoadingPageData(true);

      const playersInGreenHouseData = await queryPlayersInGreenHouse();
      const playersInYellowHouseData = await queryPlayersInYellowHouse();

      const playersInGreenHouseEdges: Array<any> =
        playersInGreenHouseData?.data?.octaFlipPlayerInGameModels?.edges ?? [];
      const playersInYellowHouseEdges: Array<any> =
        playersInYellowHouseData?.data?.octaFlipPlayerInGameModels?.edges ?? [];

      const greenPlayers = await Promise.all(
        playersInGreenHouseEdges.map(async (playerEdge) => {
          const playerAddress = playerEdge?.node?.player_address ?? "0x0";
          const rawUsername = await client.GameActions.getUsernameFromAddress(
            playerAddress
          );
          const username = shortString.decodeShortString(rawUsername);
          return {
            username,
            address: playerAddress,
          };
        })
      );


      const yellowPlayers = await Promise.all(
        playersInYellowHouseEdges.map(async (playerEdge) => {
          const playerAddress = playerEdge?.node?.player_address ?? "0x0";
          const rawUsername = await client.GameActions.getUsernameFromAddress(
            playerAddress
          );
          const username = shortString.decodeShortString(rawUsername);
          return {
            username,
            address: playerAddress,
          };
        })
      );

      greenPlayers.sort((a, b) => a.username.localeCompare(b.username));
      yellowPlayers.sort((a, b) => a.username.localeCompare(b.username));

      setPlayersInGreenHouse(greenPlayers);
      setPlayersInYellowHouse(yellowPlayers);

      setLoadingPageData(false);
    };

    loadPageData();
  }, [gameId]);

  return (
    <>
      {loadingPageData ? (
        <Loading text="Loading players..." />
      ) : (
        <AnimatingBackgroundLayout>
          <div className="flex flex-col lg:flex-row w-full gap-5 p-5 mb-13 font-major">
            <div className="w-full flex flex-col items-start lg:items-end">
              <div className="flex mb-2 justify-start lg:justify-end items-center border border-green-500 w-full max-w-[500px] bg-green-500 text-white px-2">
                <p className="text-lg ">Green Empire</p>
              </div>
              <div className="flex gap-2 flex-col items-start lg:items-end text-green-500 px-2">
                {playersInGreenHouse?.map((player) => (
                  <a
                    className={`w-fit ${
                      addAddressPadding(player?.address ?? "0x0") == address
                        ? "text-white bg-green-500 px-1"
                        : ""
                    } `}
                    href={explorer.contract(player.address)}
                  >
                    {player.username}
                    <span className="text-xs">
                      {" "}
                      {addAddressPadding(player?.address ?? "0x0") == address
                        ? "(you)"
                        : ""}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-col w-full">
              <div className="flex mb-2 justify-start px-2 items-center border border-amber-300 w-full max-w-[500px] bg-amber-300 text-white">
                <p className="text-lg ">Amber Empire</p>
              </div>
              <div className="flex gap-2 flex-col text-amber-300 px-2">
                {playersInYellowHouse?.map((player) => (
                  <a
                    className={`w-fit ${
                      addAddressPadding(player?.address ?? "0x0") == address
                        ? "text-white bg-amber-300 px-1"
                        : ""
                    } `}
                    href={explorer.contract(player.address)}
                  >
                    {player.username}
                    <span className="text-xs">
                      {" "}
                      {addAddressPadding(player?.address ?? "0x0") == address
                        ? "(you)"
                        : ""}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>{" "}
        </AnimatingBackgroundLayout>
      )}
    </>
  );
};

export default GamePlayers;
