import React from 'react'
import { MapPin} from "lucide-react";
import { Mail} from "lucide-react";
import { Phone} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Navbar from "./Navbar";

function App() {
  return (
    <div className='bg-gray-900 '>

      {/* nav */}
       <Navbar />
      {/*  */}

{/*  */}
<section id='about'>
     <div className=' flex flex-col md:flex-row items-center justify-evenly p-5 gap-10'>

      <div>
        <h6 className='text-yellow-400 font-mono text-2xl md:text-3xl '>Hello!</h6>
      <h1 className='text-white font-serif text-4xl md:text-5xl pt-5'>I'm <span className='text-yellow-400'>Rohan<br/>Uddin</span></h1>
      <p className='text-white text-base md:text-base pt-4 max-w-xl'>I'm a passionate Frontend Developer focused on creating 
       responsive, user-friendly, and visually appealing web interfaces. 
       I specialize in HTML, CSS, Bootstrap, and JavaScript to build 
        modern websites that deliver smooth user experiences across 
       all devices..</p>

      <div className='flex gap-3'>
       <button className='text-white border border-yellow-400 mt-5 p-2 rounded-4xl'>Hire me</button>
       <button className='text-white border border-yellow-400 mt-5 p-2 rounded-4xl'>My work</button>

      </div>
      
      </div>
<div>
      <img className='w-60 md:w-80 lg:w-96 rounded-4xl' src="../src/assets/my-img3.png" alt="" />
</div>

     </div>
     </section>
{/*  */}

{/* resume */}

<h1 id='resume' className='pt-5 flex justify-center font-serif text-yellow-400 text-4xl  [text-shadow:2px_2px_8px_rgba(255,255,0,0.8)]'>RESUME</h1>
<div className='flex justify-evenly pt-5 flex-col md:flex-row items-center '>

<div className='border-2 border-yellow-400 w-100 p-2 m-5 w-11/12 md:w-96 p-4'>
<h2 className='text-yellow-400 font-mono text-2xl'>2025</h2>
<h1 className='text-yellow-400 font-serif text-2xl'>Matric</h1>
<p className='text-white'>Al-Hidayah Academy School</p>
<p className='text-white'>I've completed my matric from Al-Hidayah Academy School in Computer Science</p>
</div>


<div className='border-2 border-yellow-500 w-100 p-2 m-5 w-11/12 md:w-96 p-4'>
<h2 className='text-yellow-400 font-mono text-2xl'>2025-2027</h2>
<h1 className='text-yellow-400 font-serif text-2xl'>Intermediate</h1>
<p className='text-white'>SM Govt science college</p>
<p className='text-white'>I've currently studying SM Govt.Science college for completing my Intermediate</p>
</div>

</div>

<div className='flex justify-evenly flex-col md:flex-row items-center'>

<div className='border-2 border-yellow-400 w-100 p-2 m-5 w-11/12 md:w-96 p-4'>
<h2 className='text-yellow-400 font-mono text-2xl'>2025</h2>
<h1 className='text-yellow-400 font-serif text-2xl'>Frontend Developer</h1>
<p className='text-white'>Saylani Mass IT Trainig</p>
<p className='text-white'>I've completed my frontend development course from saylani.I'm currently learning full stack web development from saylani</p>
</div>


<div className='border-2 border-yellow-500 w-100 p-2 m-5 w-11/12 md:w-96 p-4'>
<h2 className='text-yellow-400 font-mono text-2xl'>2026</h2>
<h1 className='text-yellow-400 font-serif text-2xl'>Full Stack-Developer</h1>
<p className='text-white'>Saylani Mass IT Trainig</p>
<p className='text-white'>I've completed my Full Stack development course from saylani</p>
</div>

</div>

{/* resume */}


{/* Skills */}

<h1 id='skills' className='pt-5 mt-5 flex justify-center font-serif text-yellow-400 text-4xl  [text-shadow:2px_2px_8px_rgba(255,255,0,0.8)]'>SKILLS</h1>
<div className='flex flex-wrap gap-10 justify-center pt-5 mt-5 md:flex-row items-center flex-col'>

  <button className='text-white text-2xl border-2 border-yellow-400 rounded-full p-3 font-serif'>HTML</button>
  <button className='text-white text-2xl border-2 border-yellow-400 rounded-full p-3 font-serif'>CSS</button>
  <button className='text-white text-2xl border-2 border-yellow-400 rounded-full p-3 font-serif'>Bootstrap</button>
  <button className='text-white text-2xl border-2 border-yellow-400 rounded-full p-3 font-serif'>TailwindCSS</button>
  <button className='text-white text-2xl border-2 border-yellow-400 rounded-full p-3 font-serif'>JavaScript</button>
  <button className='text-white text-2xl border-2 border-yellow-400 rounded-full p-3 font-serif'>React Js</button>
  <button className='text-white text-2xl border-2 border-yellow-400 rounded-full p-3 font-serif'>TypeScript</button>
</div>
{/* Skills */}



{/* My Projects */}
<div>
  <h1 id='projects' className='pt-5 mt-5 flex justify-center font-serif text-yellow-400 text-4xl  [text-shadow:2px_2px_8px_rgba(255,255,0,0.8)]'>PROJECTS</h1>
</div>

<div className='flex flex-wrap justify-center gap-6 pt-5'>
  
<div className='border-2 border-yellow-400 w-11/12 sm:w-80 md:w-80 p-4'>
  <img className='w-90' src="./src/assets/project1.png" alt="" />
  <h3 className='text-yellow-400 font-serif text-2xl pt-2'>E-commerce</h3>
    <a
    href="https://relaxed-chimera-f81fd4.netlify.app/"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block mt-2 border-2 border-yellow-400 text-yellow-400 px-4 py-2 rounded-lg"
  >
    Live Demo
  </a>
   </div>


<div className='border-2 border-yellow-400 w-11/12 sm:w-80 md:w-80 p-4'>
  <img className='w-90' src="./src/assets/project2.png" alt="" />
  <h3 className='text-yellow-400 font-serif text-2xl pt-2'>Website Clone</h3>
    <a
    href="https://stellular-strudel-c885aa.netlify.app/"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block mt-2 border-2 border-yellow-400 text-yellow-400 px-4 py-2 rounded-lg"
  >
    Live Demo
  </a>
   </div>

<div className='border-2 border-yellow-400 w-11/12 sm:w-80 md:w-80 p-4'>
  <img className='w-90' src="./src/assets/project3.png" alt="" />
  <h3 className='text-yellow-400 font-serif text-2xl pt-2'>Tere Web clone</h3>
    <a
    href="https://willowy-lebkuchen-253bef.netlify.app/"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block mt-2 border-2 border-yellow-400 text-yellow-400 px-4 py-2 rounded-lg"
  >
    Live Demo
  </a>
   </div>



</div>
{/* My Projects */}

{/* Contact */}
<div>
  <h1 id='contact' className='pt-5 mt-5 flex justify-center font-serif text-yellow-400 text-4xl  [text-shadow:2px_2px_8px_rgba(255,255,0,0.8)]'>CONTACT</h1>
</div>

<div className='flex justify-center gap-10 md:flex-row items-center flex-col  '>


<div className="flex flex-col  items-center gap-2 pt-5 mt-5">
  <MapPin className="text-yellow-400" size={30} />
  <span className="text-white">Karachi, Pakistan</span>
</div>

  <div className="flex flex-col  items-center pt-5 mt-5 ">
    <Mail className="w-8 h-8 text-yellow-400" />
    <p className="text-white mt-2">uddin657321@gmail.com</p>
  </div>

  <div className="flex flex-col  items-center pt-5 mt-5">
    <Phone className="w-8 h-8 text-yellow-400" />
    <p className="text-white mt-2">+92 166131788</p>
  </div>

<div className="flex flex-col items-center pt-5 mt-5">
  <FaGithub className="w-8 h-8 text-yellow-400" />
  <p className="text-white mt-2">Rohanuddin44</p>
</div>

<div className="flex flex-col items-center pt-5 mt-5">
  <FaLinkedin className="w-8 h-8 text-yellow-400" />
  <p className="text-white mt-2">rohan-uddin7</p>
</div>

</div>


{/*  */}


{/*  */}
<div className="flex justify-center items-center p-10">

<div className='flex flex-col justify-center items-center m-5 p-10 gap-5 border-2 border-yellow-400 rounded-3xl'>
<input type="text" placeholder='Enter your Name' className='text-white w-40 border-2 border-white p-2 rounded-2xl'/>  
<input type="text" placeholder='Enter your Email' className='text-white w-40 border-2 border-white p-2 rounded-2xl'/>
<input type="text" placeholder='Enter your subject' className='text-white w-40 border-2 border-white p-2 rounded-2xl'/>
<input type="text" placeholder='Enter your message'  className='text-white  wx-100 border-2 border-white p-4 rounded-2xl'/>
<button className='w-full border-2 border-yellow-400 rounded-full py-2 text-white'>Send Message</button>
</div>

</div>
{/*  */}





    </div>
  )
}

export default App