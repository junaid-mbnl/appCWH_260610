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

  const removeBodyClass=()=>{
    document.body.classList.remove('bg-light')
    document.body.classList.remove('bg-dark')
    document.body.classList.remove('bg-success')
    document.body.classList.remove('bg-warning')
    document.body.classList.remove('bg-danger')
    document.body.classList.remove('bg-primary')
  };
  const toggleModeFunction = (cls) => {
    removeBodyClass();
    document.body.classList.add('bg-'+cls)
    if (mode === "light") {
      setMode("dark");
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
