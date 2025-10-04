import "./App.css";
import MainDash from "./components/MainDash/MainDash";
import Sidebar1 from "./components/Sidebar1";
import RightSide from "./components/RightSide/RightSide";

function App() {
  return (
    <div className="App">
      <div className="AppGlass">
        <Sidebar1 />
        <MainDash />
        <RightSide />
      </div>
    </div>
  );
}

export default App;
