function Hero(){

 return(

<section className="hero">

<h1>
Hello, I'm Akintomide Feranmi
</h1>

<h2>
Computer Science Student
</h2>

<p>
I build modern websites and software applications using React,
Java and other technologies.
</p>

<button onClick={()=>document.getElementById("projects").scrollIntoView()}>
View My Work
</button>


</section>

 );

}

export default Hero;