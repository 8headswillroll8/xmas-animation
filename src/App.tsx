import KnitBackground from "./components/KnitBackground";
import KnitAnimation from "./components/KnitAnimation";
import KnitCandle from "./components/KnitCandle";
import "./App.css";

function App() {
  return (
    <main className="knit-scene">
      <KnitBackground />
      <KnitAnimation />

      <div className="festive-content">
        <KnitCandle />

        <div className="greeting">
          <h1 className="greeting-title">
            <span className="greeting-intro">May your</span>{" "}
            <span className="greeting-merry">days be merry</span>{" "}
            <span className="greeting-ending">
              <span className="greeting-and">and</span>{" "}
              <span className="greeting-bright">bright</span>
            </span>
          </h1>

          <p className="greeting-subtitle">
            A little joy, a little rest and the luxury of having no plans.
          </p>
        </div>
      </div>
    </main>
  );
}

export default App;
