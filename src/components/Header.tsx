import { ConnectWallet } from "./ConnectWallet";
import { useNavigate } from "react-router";
import { CONFIG } from "../config";
import { ENV_OPTIONS } from "../utils/constants";
import { ConnectLocalWallet } from "./ConnectLocalWallet";
import hamburgerSvg from "../assets/svgs/hamburger-1.svg";
import soundPNG from "../assets/images/sound.png";
import noSoundPNG from "../assets/images/no-sound.png";
import logoutPNG from "../assets/images/logout.png";

import Drawer from "react-modern-drawer";

import "react-modern-drawer/dist/index.css";
import { useEffect, useState } from "react";
import { useSoundCustom } from "../context/sound-context";
import { useDisconnect } from "@starknet-react/core";
import DrawerButton from "./DrawerButton";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleDrawer = () => {
    setIsOpen((prevState) => !prevState);
  };

  const navigate = useNavigate();
  const { disconnect } = useDisconnect();
  const { playBackgroundMusic, pauseBackgroundMusic, playingBackgroundMusic } = useSoundCustom();

  return (
    <>
      <header className="font-major fixed top-0 w-full h-[40px] text-white bg-stone-900 items-center flex justify-center z-101 mx-auto px-3">
        <nav className="w-full sm:max-w-[90%] items-center flex justify-between">
          <div
            className="text-lg md:text-xl cursor-pointer"
            onClick={() => navigate("/")}
          >
            OCTAFLIP
          </div>
          <div className="flex gap-5">
            {!playingBackgroundMusic && (
              <button
                onClick={() => {
                  playBackgroundMusic();
                }}
                className="cursor-pointer"
              >
                <img width={30} height={30} src={noSoundPNG} />
              </button>
            )}
            {playingBackgroundMusic && (
              <button
                onClick={() => {
                  pauseBackgroundMusic();
                }}
                className="cursor-pointer"
              >
                <img width={30} height={30} src={soundPNG} />
              </button>
            )}

            {CONFIG.ENV === ENV_OPTIONS.LOCAL ? (
              <ConnectLocalWallet />
            ) : (
              <ConnectWallet />
            )}
            <button className="cursor-pointer" onClick={toggleDrawer}>
              <img src={hamburgerSvg} />
            </button>
          </div>
        </nav>

        <Drawer
          open={isOpen}
          onClose={toggleDrawer}
          direction="right"
          className=""
        >
          <div className="flex flex-col bg-black h-full shadow-lg shadow-slate-900">
            <div className="flex justify-center gap-5 items-center p-x py-4 w-full">
              {CONFIG.ENV === ENV_OPTIONS.LOCAL ? (
                <ConnectLocalWallet />
              ) : (
                <ConnectWallet />
              )}
              <button className="cursor-pointer" onClick={() => disconnect()}>
                <img src={logoutPNG} width={25} height={25} />
              </button>
            </div>
            <div className="h-5"></div>
            <div className="w-full text-center text-xs italic">
              "They’ll remember your name… if you flip enough tiles."
            </div>
            <div className="h-5"></div>
            <div className="flex flex-col w-full justify-start items-center">
              <DrawerButton
                text="Account"
                onClick={() => navigate("/account")}
                noArrow={true}
              />
              <DrawerButton
                text="Settings"
                onClick={() => navigate("/settings")}
                noArrow={true}
              />
              <DrawerButton
                text="Help"
                onClick={() => navigate("/help")}
                noArrow={true}
              />
              <div className="h-10"></div>
              <DrawerButton
                text="Main menu"
                onClick={() => navigate("/home")}
                noArrow={true}
              />
              <DrawerButton
                text="Ongoing games"
                onClick={() => navigate("/games/ongoing")}
                noArrow={true}
              />
              <DrawerButton
                text="Logout"
                onClick={() => disconnect()}
                noArrow={true}
              />
            </div>

            <div className="text-white mt-10 px-2 flex flex-col gap-3">
              <p className="text-sm">Follow us on X: <a href="https://x.com/octaflip" className="underline text-amber-300"> <br/>@octaflip</a></p>
              <p className="text-sm">Join our Telegram: <a href="https://t.me/+22AAJe0f6B9hN2E0" className="underline text-amber-300">@octaflip_game</a></p>
              <p className="text-sm">Having issues with the game? <a href="https://docs.google.com/forms/d/e/1FAIpQLSfwWE3Go925wiOowRlRLkZ-9s7BZ1b2Ia1IXa6-eAPU-Dj95Q/viewform?usp=header" className="underline text-amber-300">Fill feedback form</a></p>
            </div>
          </div>
        </Drawer>
      </header>
    </>
  );
};
export default Header;
