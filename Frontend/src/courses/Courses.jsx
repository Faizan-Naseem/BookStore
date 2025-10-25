import React from "react";
import NavBar from "../components/NavBar";
import Course from "../components/Course";
import Footer from "../components/Footer";

function Courses() {
  return (
    <>
      <div className="fixed top-0 z-50 dark:bg-slate-900 dark:text-white">
        <NavBar />
      </div>
      <div className="min-h-screen dark:bg-slate-900 dark:text-white">
        <Course />
      </div>
      <Footer />
    </>
  );
}

export default Courses;
