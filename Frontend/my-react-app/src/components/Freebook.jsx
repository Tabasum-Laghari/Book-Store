import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import list from '../../public/list.json'

export default function Freebook() {

  // filter free books
  const  filterData = list.filter((data) => data.category === "free")
  console.log(filterData);

  return (
    <>
      <div className='max-w-screen-2xl container mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center gap-8 pt-10 pb-10'>
        <h1 className='text-3xl font-bold text-center my-10'>Free Books</h1>
  <p>
          Here are some free books you can download!
        </p>
      </div>
      <div>

import React from "react";
import Slider from "react-slick";

export default function SimpleSlider() {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
    <Slider {...settings}>
      <div>
        <h3>1</h3>
      </div>
      <div>
        <h3>2</h3>
      </div>
      <div>
        <h3>3</h3>
      </div>
      <div>
        <h3>4</h3>
      </div>
      <div>
        <h3>5</h3>
      </div>
      <div>
        <h3>6</h3>
      </div>
    </Slider>
  );
}

        
      </div>
    </>
  )
}
