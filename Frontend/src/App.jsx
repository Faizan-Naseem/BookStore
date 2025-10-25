import React from "react";
import "./index.css";
import Home from "./Home.jsx";
import Course from "./courses/Courses.jsx";
import Conatct from "./components/Contact.jsx";
import About from "./components/About.jsx";
import Courses from "./courses/Courses.jsx";
import { BrowserRouter, Router, Route, Routes, Link } from "react-router-dom";
import Signup from "./components/SignUp.jsx";
import Login from "./components/Login.jsx"
function App() {
  return (
    <>
    <div className="dark:bg-slate-900 dark:text-white"> 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course" element={<Courses />} />
        <Route path="/contact" element={<Conatct />} />
        <Route path="/about" element={<About />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

      </Routes>
    </div>
    </>
  );
}

export default App;
