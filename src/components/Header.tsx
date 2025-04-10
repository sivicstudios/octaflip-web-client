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
import { useState } from "react";
import { useSoundCustom } from "../context/sound-context";
import { useDisconnect } from "@starknet-react/core";
import MainButton from "./MainButton";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [playingBackgroundMusic, setPlayingBackgroundMusic] = useState(false);
  const toggleDrawer = () => {
    setIsOpen((prevState) => !prevState);
  };

  const navigate = useNavigate();
  const { disconnect } = useDisconnect();
  const { playBackgroundMusic, pauseBackgroundMusic } = useSoundCustom();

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
                  setPlayingBackgroundMusic(true);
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
                  setPlayingBackgroundMusic(false);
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
              <MainButton
                text="Account"
                onClick={() => navigate("/account")}
                noArrow={true}
              />
              <MainButton
                text="Settings"
                onClick={() => navigate("/settings")}
                noArrow={true}
              />
              <MainButton
                text="Help"
                onClick={() => navigate("/help")}
                noArrow={true}
              />
              <div className="h-10"></div>
              <MainButton
                text="Main menu"
                onClick={() => navigate("/home")}
                noArrow={true}
              />
              <MainButton
                text="Ongoing games"
                onClick={() => navigate("/games/ongoing")}
                noArrow={true}
              />
              <MainButton
                text="Logout"
                onClick={() => disconnect()}
                noArrow={true}
              />
            </div>
          </div>
        </Drawer>
      </header>
    </>
  );
};
export default Header;
