import Header from "./components/Header";
import { useNavigate } from "react-router";
import Button from "./components/Button";
import Footer from "./components/Footer";
const App = () => {
  let navigate = useNavigate();

  return (
    <>
      <div className="bg-stone-900 w-full min-h-screen h-full">
        <Header />
        <div className="py-12 w-full h-full items-center justify-center flex flex-col space-y-4 px-8">
          <div
            className={`w-full h-full min-h-[80vh] justify-center items-center mx-auto flex flex-col space-y-6 relative`}
          >
            <div className="w-full mx-auto flex items-center justify-center space-x-4">
              <Button text="NEW GAME" onClick={() => navigate("/new")} />
              <Button text="JOIN GAME" onClick={() => navigate("/join")} />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default App;
