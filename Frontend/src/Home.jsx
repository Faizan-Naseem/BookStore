import React from "react";
import NavBar from "./components/NavBar.jsx";
import Banner from "./components/Banner.jsx";
import Footer from "./components/Footer.jsx";
import FreeBook from "./components/FreeBook.jsx";

const Home = () => {
  return (
    <>
    <div className="dark:bg-slate-900 dark:text-white">
      <NavBar />
      <Banner />
      <FreeBook />
      <Footer />
      </div>
    </>
  );
};

export default Home;
