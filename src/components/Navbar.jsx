function Navbar({ownerName,darkMode,setDarkMode}){


return(

<nav className="navbar">


<h2>
{ownerName}
</h2>


<div>

<a href="#about">
About
</a>


<a href="#projects">
Projects
</a>


<a href="#contact">
Contact
</a>


<button 
className="mode-btn"
onClick={()=>setDarkMode(!darkMode)}
>

{darkMode ? "☀️ Light" : "🌙 Dark"}

</button>


</div>


</nav>

)

}


export default Navbar;