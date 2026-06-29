import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";


function App(){

const [darkMode,setDarkMode] = useState(true);


return(

<div className={darkMode ? "dark" : "light"}>


<Navbar 
ownerName="Nwaneri David"
darkMode={darkMode}
setDarkMode={setDarkMode}
/>


<Hero />

<About />

<Projects />

<Contact />


</div>

)

}


export default App;