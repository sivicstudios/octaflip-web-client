import { lookupAddresses } from "@cartridge/controller";
import { shortenHex } from "@dojoengine/utils";
import React, { useEffect, useState } from "react";

const UsernameOrAddress = ({ address }) => {
  const [usernameOrAddress, setUsernameOrAddress] = useState(null);

  async function getUsernameFromAddress(address: string) {
    const addressMap = await lookupAddresses([address]);
    const usernameOrAddress = addressMap.get(address) ?? shortenHex(address, 4);
    setUsernameOrAddress(usernameOrAddress);
  }

  useEffect(() => {
    if (address) {
      getUsernameFromAddress(address);
    }
  }, []);

  return <div>{usernameOrAddress}</div>;
};

export default UsernameOrAddress;
