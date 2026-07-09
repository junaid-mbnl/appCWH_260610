import { useState } from "react";
import "./App.css";

import TextForm from "./components/TextForm";
import DarkMode from "./components/DarkMode";
import Navbar from "./components/NavBar";
import AlertMainPage from "./components/alertComps/AlertMainPage";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [screen, setScreen] = useState("text");

  const [mode, setMode] = useState("light");
  const toggleModeFunction = () => {
    if (mode === "light") {
      setMode("dark");
      document.title = "React [Dark]";
      setInterval(() => {
        document.title = "Text Utils is amazing";
      }, 500);
      setInterval(() => {
        document.title = "Install Text Utils now";
      }, 1500);
    } else {
      setMode("light");
    }
  };

  return (
    <>
      <div className="App">
        <p>Main Division.</p>
        <Router>
          <Routes>
            <Route exact path="/counter" element={<DarkMode />} />

            <Route path="/" element={<TextForm heading="heading route" />} />
          </Routes>
        
        <button onClick={() => setScreen("text")}> Text</button>
        <button onClick={() => setScreen("counter")}>Theme</button>
        <button onClick={() => setScreen("navbar")}>State in App</button>
        <button onClick={() => setScreen("alert")}>Alert</button>
        <hr />
        {screen === "text" && <TextForm heading="Heading2" />}
        {screen === "counter" && <DarkMode />}
        {screen === "navbar" && <Navbar title="TexUtils" mode={mode} toggleMode={toggleModeFunction} aboutText="This tab is for demonstration of state value stored in Home despite component getting destroyed at each screen change."/>}
        {screen === "alert" && <AlertMainPage />}
        </Router>
      </div>
    </>
  );
}

export default App;
