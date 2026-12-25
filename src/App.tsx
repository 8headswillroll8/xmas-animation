import KnitBackground from "./components/KnitBackground";
import KnitAnimation from "./components/KnitAnimation";
import KnitCandle from "./components/KnitCandle";
import "./App.css";

function App() {
  return (
    <div className="knit-scene">
      <KnitBackground />
      <KnitAnimation />
      <KnitCandle />
    </div>
  );
}

export default App;
