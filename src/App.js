import React,{useState} from "react";
import Header from "./Components/Header";
import Toggle from "./Components/Toggle";
import Features from "./Components/Features";
import "./style.css";

function App() {
  const [darkMode,setDarkMode]=useState(true);
  return (
    <div className={darkMode?"dark":"light"}>
      <Header />
      <Toggle darkMode={darkMode} setDarkMode={setDarkMode}/>
      <Features darkMode={darkMode} />
    </div>
  );
}

export default App;