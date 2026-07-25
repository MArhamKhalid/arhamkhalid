import './App.css';
// import Preloader from './My Components/Preloader';
import Navbar from './My Components/Navbar';
import Home from './My Components/Home';
import Skills from './My Components/Skills';
import Education from './My Components/Education';
// import Educationlist from './My Components/Educationlist';
import Contact from './My Components/Contact';
import Footer from './My Components/Footer';


function App() {
  return (
    <>
    {/* <Preloader/> */}
    <Navbar/>
    <Home/>
    <Skills/>
    <Education/>
    {/* <Educationlist/> */}
    <Contact/>
    <Footer/>
    </>
  );
}

export default App;
