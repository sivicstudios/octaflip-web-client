import { useAccount, useBalance, useExplorer } from "@starknet-react/core";
import BigNumber from "bignumber.js";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import Button from "../components/Button";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { USDC_TOKEN_ADDRESS } from "../utils/constants";
import { getERC20Contract } from "../utils/erc20";
import { ConnectWalletToast } from "../components/ConnectWalletToast";

const Claim = () => {
  const [claiming, setClaiming] = useState(false);
  const [txnHash, setTxnHash] = useState<string>();
  const [recipient, setRecipient] = useState<string>();
  const [bal, setBal] = useState(0);

  const explorer = useExplorer();
  const { account } = useAccount();

  async function fetchBalance() {
    getERC20Contract(USDC_TOKEN_ADDRESS).then(async (contract) => {
      const bal = await contract.functions.balance_of(account?.address);
      setBal(bal);
    });
  }

  async function claim() {
    if (!account?.address) {
      toast.custom((id) => <ConnectWalletToast id={id} />);
      return;
    }

    if (!bal) {
      toast.error("Transfer amount not set");
      return;
    }

    if (!recipient) {
      toast.error("Recipient address not set");
      return;
    }

    setClaiming(true);
    setTxnHash(undefined);
    try {
      const res = await (
        await getERC20Contract(USDC_TOKEN_ADDRESS, account)
      ).functions.transfer(recipient, bal);

      if (res.code == "SUCCESS") {
        toast.success("Claim successful!");
        fetchBalance();
        setTxnHash(res.transaction_hash);
      } else {
        toast.error("Claim failed!");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setClaiming(false);
    }
  }

  useEffect(() => {
    if (account?.address) {
      fetchBalance();
    }
  }, [account?.address, txnHash]);

  return (
    <>
      <Header />
      <div className="bg-stone-900 w-full min-h-screen h-full font-black flex justify-center items-center">
        <div className="border-2 rounded-2xl border-stone-400 w-2xl h-auto flex flex-col items-center p-4">
          <p className="font-black text-white text-3xl mb-5">CLAIM REWARDS</p>
          <input
            type="text"
            id="text"
            className="bg-gray-500 font-mono border mb-5 border-gray-300 text-white text-sm rounded-lg focus:ring-stone-500 focus:border-stone-500 block w-full p-2.5"
            placeholder="Enter your Starknet wallet address"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            required
          />
          {account?.address && (
            <p className="text-red-600 text-sm">
              Please only send to a Starknet wallet address to avoid losing your
              funds
            </p>
          )}

          <p className="text-green-500">
            {account?.address
              ? `Bal: ${BigNumber(bal).shiftedBy(-6).toString()} USDC`
              : "You are not logged in"}
          </p>
          <Button
            disabled={claiming || bal == 0}
            onClick={async () => await claim()}
            text={claiming ? "CLAIMING..." : "CLAIM"}
          />

          {txnHash && (
            <p className="mt-5 text-white">
              Transaction hash:{" "}
              <a
                href={explorer.transaction(txnHash)}
                className="underline"
                target="blank"
                rel="noreferrer"
              >
                {txnHash}
              </a>
            </p>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Claim;
