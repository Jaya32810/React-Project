// import logo from './logo.svg';
import './App.css';
import { Route,Routes } from 'react-router-dom';
import Landing from './Landing/Landing';
import Home from './Home/Home';
import About from './About/About';
import Login from './Login/Login';
import Contact from './Contact/Contact';
import Booking from './Booking/Booking';
import Facilities from "./Facilities/Facilities";
import Register from './Register/Register';
import Navbar from './Navbar/Navbar';

 function App() {
  return (
    <div className="App">
      <Landing/>
      <Navbar/> 
     
      <Routes>
        <Route path="/Home" element={<Home/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Login" element={<Login/>}/>
        <Route path="/Contact" element={<Contact/>}/>
        <Route path="/Booking" element={<Booking/>}/>
        <Route path="/Facilities" element={<Facilities/>}/>
        <Route path="/Register" element={<Register/>}/>
      </Routes>
    
    

    </div>
  );
}

export default App;
