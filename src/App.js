import { useState } from 'react';
import './App.css';
import TextForm from './components/TextForm';
import DarkMode
 from './components/DarkMode';
function App() {
  const [screen, setScreen] = useState("text")
  return (
    <>
    <div className="App">
      <p>Main Division.</p>
      <button onClick={()=> setScreen("text")}> Text</button>
      <button onClick={()=> setScreen("counter")}>Theme</button>
      <hr/>
      {screen === "text" && <TextForm heading="Heading2"/>}
      {screen === "counter" && <DarkMode/>}
    </div>
    </>
  );
}

export default App;
