import React from "react";
const Cards = ({item}) => {
  return (
    <>
      <div className="p-3 m-4 flex justify-center " >
        <div className="card bg-base-100 w-96 shadow-sm cursor-pointer md:w-150 hover:scale-105 md:h-80 hover:transition-all duration-300 dark:bg-slate-900 dark:text-white  dark:border "> 
          <figure>
            <img
              src= "Banner.jpg"
              alt="Shoes"
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">
             {item.name}
              <div className="badge badge-secondary">{item.category}</div>
            </h2>
            <p>
            {item.title}
            </p>
            <div className="card-actions justify-between">
              <div className="badge badge-outline px-2 ">{item.price}</div>
              <div className=" badge-outline  hover:bg-pink-400 transition hover:text-white px-4 py-1 rounded-full outline-0 ">Buy Now</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cards;
