import React from "react";
import list from "/src/list.json";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Cards from "./Cards";

function FreeBook() {
  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  let filterData = list.filter((data) => data.category === "Free");

  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-30 px-14 md:flex-row">
        <div>
          {" "}
          <h1 className="font-semibold my-2 ">Free Offered Courses</h1>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nostrum
            consequuntur tempora laudantium, iste quos expedita voluptates,
            alias molestias vitae laboriosam delectus quaerat magnam at,
            voluptatem animi ipsa eaque in! Perspiciatis?
          </p>
        </div>

        <div className="slider-container mt-10 dark:bg-slate-900 dark:text-white">
          <Slider {...settings}>
            {filterData.map((item) => (
              <Cards item={item} key={item.id} />
            ))}
          </Slider>
        </div>
      </div>
    </>
  );
}

export default FreeBook;
