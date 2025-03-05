import logo from "./../assets/images/flip.png";
import { ConnectWallet } from "./ConnectWallet";
import { useNavigate } from "react-router";
import { CONFIG } from "../config";
import { ENV_OPTIONS } from "../utils/constants";
import { ConnectLocalWallet } from "./ConnectLocalWallet";
import NavButton from "./NavButton";

const Header = () => {
  const navigate = useNavigate();

  return (
    <>
      <header className="w-full bg-stone-900 items-center flex justify-center mx-auto px-8">
        <nav className="w-full sm:max-w-[90%] items-center flex justify-between pt-2">
          <h2
            onClick={() => navigate("/")}
            className="text-2xl font-black w-auto flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span className="text-stone-300">OCTA</span>
            <img
              src={logo}
              alt="logo"
              className="w-6 h-6"
              width={24}
              height={24}
            />
            <span className="text-stone-400">FLIP</span>
          </h2>
          <div className="flex gap-20">
            {/* <NavButton text="New" onClick={() => navigate("/new")} />
            <NavButton text="Join" onClick={() => navigate("/join")} /> */}
            <NavButton text="Home" onClick={() => navigate("/")} />
          </div>

          {CONFIG.ENV === ENV_OPTIONS.LOCAL ? (
            <ConnectLocalWallet />
          ) : (
            <ConnectWallet />
          )}
        </nav>
      </header>
    </>
  );
};
export default Header;
