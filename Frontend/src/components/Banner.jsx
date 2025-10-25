import React from "react";
import banner from "../../public/Banner.jpg";
const Banner = () => {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row ">
        <div className="w-full md:w-1/2 mt-12 md:mt-32 order-2 md:order-1 ">
          <div className="space-y-6 ">
            <h1 className="text-4xl m-10">
              Hello, Welcome to learn something
              <span className="text-pink-600">new everyday!!!</span>
            </h1>
            <p className="m-10">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit
              provident a necessitatibus minima dicta assumenda nemo vero
              voluptas culpa dolor. Natus rem voluptatum facere, illum
              aspernatur voluptates tenetur obcaecati quos.
            </p>

            <label className="input validator ml-10 dark:outline-1 w-1/2 md:w-3/4 dark:bg-slate-900 dark:text-white">
              <svg
                className="h-[1em] opacity-50 "
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
              </svg>
              <input type="email" placeholder="mail@site.com" required  className="dark:bg-slate-900 dark:text-white "/>
            </label>
          </div>

          <button className="btn btn-secondary  mx-10 my-6 w-30 p-6">
            submit
          </button>
        </div>
        <div className="w-full md:w-1/2 order-1">
          <img className="mt-20  " src={banner} alt="banner" />
        </div>
      </div>
    </>
  );
};

export default Banner;
