import { lookupAddresses } from "@cartridge/controller";
import { useDojoSDK } from "@dojoengine/sdk/react";
import { hexToAscii, shortenHex } from "@dojoengine/utils";
import React, { useEffect, useState } from "react";
import { shortString } from "starknet";

const UsernameOrAddress = ({
  address,
  color,
}: {
  address: string;
  color?: string;
}) => {
  const [usernameOrAddress, setUsernameOrAddress] = useState(null);

  const { client } = useDojoSDK();

  async function getUsernameFromAddressGame(address: string) {
    try {
      const rawUsername = await client.GameActions.getUsernameFromAddress(
        address
      );
      setUsernameOrAddress(shortString.decodeShortString(rawUsername));
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    if (address) {
      getUsernameFromAddressGame(address);
    }
  }, []);

  return (
    <div className={`border border-${color} px-2`}>{usernameOrAddress}</div>
  );
};

export default UsernameOrAddress;
