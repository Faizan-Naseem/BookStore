import React from "react";

function Contact() {
  return (
    <>
      <div className="flex justify-center items-center  ">
        <form action="">
          <div className="relative flex flex-col md:max-w-xl h-120 mx-auto my-40 p-5 rounded-md 
          shadow-md  bg-white dark:text-white dark:bg-slate-900 dark:border-2  shadow-slate-300 border-1 md:text-2xl ">
            <h1 className="pt-2 pl-4 font-semi-bold text-2xl md:text-2xl">Contact Us</h1>
            <div className="ml-4 mt-4">
              <label htmlFor="">Name</label>
              <br />
              <input
                className="rounded ml-1  mt-2 pl-2 border-1 w-sm md:w-md"
                type="text"
                placeholder="Enter your name"
              />
            </div>
            <div className="ml-4 mt-4">
              <label htmlFor="">Email</label>
              <br />
              <input
                className="rounded ml-1  mt-2 pl-2 border-1 w-sm md:w-md"
                type="text"
                placeholder="Enter your email"
              />
            </div>
            <div className="ml-4 mt-4">
              <label htmlFor="message">Message</label>
              <br />
              <textarea
                className="rounded ml-1  mt-2 pl-2 border-1 w-sm md:w-md"
                name="message"
                id="message"
                placeholder="Enter your message"
              ></textarea>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}

export default Contact;
