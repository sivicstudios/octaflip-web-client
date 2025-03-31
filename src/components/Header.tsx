import { ConnectWallet } from "./ConnectWallet";
import { useNavigate } from "react-router";
import { CONFIG } from "../config";
import { ENV_OPTIONS } from "../utils/constants";
import { ConnectLocalWallet } from "./ConnectLocalWallet";
import hamburgerSvg from "../assets/svgs/hamburger-1.svg";

// import component 👇
import Drawer from "react-modern-drawer";

//import styles 👇
import "react-modern-drawer/dist/index.css";
import { useState } from "react";
import { useSound } from "../context/sound-context";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [playingBackgroundMusic, setPlayingBackgroundMusic] = useState(false);
  const toggleDrawer = () => {
    setIsOpen((prevState) => !prevState);
  };

  const navigate = useNavigate();
  const { playBackgroundMusic, pauseBackgroundMusic } = useSound();

  return (
    <>
      <header
        className="w-full h-[40px] text-white bg-stone-900 items-center flex justify-center mx-auto px-3"
        style={{ fontFamily: "'Stalinist One', monospace" }}
      >
        <nav className="w-full sm:max-w-[90%] items-center flex justify-between">
          <div onClick={() => navigate("/")}>H</div>
          <div className="flex gap-5">
            {!playingBackgroundMusic && (
              <button
                onClick={() => {
                  setPlayingBackgroundMusic(true)
                  playBackgroundMusic();
                }}
              >
                Sfx
              </button>
            )}
            {playingBackgroundMusic && (
              <button
                onClick={() => {
                  setPlayingBackgroundMusic(false)
                  pauseBackgroundMusic();
                }}
              >
                No-Sfx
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
          className="bla bla bla"
        >
          {" "}
          <div
            id="drawer-right-example"
            className="fixed top-0 right-0 z-40 h-screen p-4 overflow-y-auto transition-transform translate-x-full bg-white w-80 dark:bg-gray-800"
            tabindex="-1"
            aria-labelledby="drawer-right-label"
          >
            <h5
              id="drawer-right-label"
              className="inline-flex items-center mb-4 text-base font-semibold text-gray-500 dark:text-gray-400"
            >
              <svg
                className="w-4 h-4 me-2.5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
              </svg>
              Right drawer
            </h5>
            <button
              type="button"
              data-drawer-hide="drawer-right-example"
              aria-controls="drawer-right-example"
              className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 absolute top-2.5 end-2.5 inline-flex items-center justify-center dark:hover:bg-gray-600 dark:hover:text-white"
            >
              <svg
                className="w-3 h-3"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 14"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                />
              </svg>
              <span className="sr-only">Close menu</span>
            </button>
            <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
              Supercharge your hiring by taking advantage of our{" "}
              <a
                href="#"
                className="text-blue-600 underline font-medium dark:text-blue-500 hover:no-underline"
              >
                limited-time sale
              </a>{" "}
              for Flowbite Docs + Job Board. Unlimited access to over 190K
              top-ranked candidates and the #1 design job board.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <a
                href="#"
                className="px-4 py-2 text-sm font-medium text-center text-gray-900 bg-white border border-gray-200 rounded-lg focus:outline-none hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
              >
                Learn more
              </a>
              <a
                href="#"
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
              >
                Get access{" "}
                <svg
                  className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 10"
                >
                  <path
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M1 5h12m0 0L9 1m4 4L9 9"
                  />
                </svg>
              </a>
            </div>
          </div>
        </Drawer>
      </header>
    </>
  );
};
export default Header;
