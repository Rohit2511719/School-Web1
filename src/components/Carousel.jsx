import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const Carousel = () => {
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 7,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    speed: 6000,
    cssEase: "linear",
    pauseOnHover: true,
    arrows: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3, slidesToScroll:1 } }, // medium screens
      { breakpoint: 768, settings: { slidesToShow: 3, slidesToScroll:1 } },  // tablets & small screens
      { breakpoint: 640, settings: { slidesToShow: 3, slidesToScroll:1 } },  // mobile
    ]
  };

  const images = [
    "./images/s1.svg",
    "./images/s2.svg",
    "./images/s3.svg",
    "./images/s4.svg",
    "./images/s5.svg",
    "./images/s6.svg",
    "./images/s7.svg",
    "./images/s8.webp",
    "./images/s9.webp",
    "./images/s10.svg",
  ];

  return (
    <>
      <h1 className="text-4xl text-center font-semibold mt-10">
        Trusted By Premier Academic Partners
      </h1>

      <div
        className="relative w-full mx-auto mt-8 overflow-hidden"
        onMouseEnter={() => sliderRef.current?.slickPause()}
        onMouseLeave={() => sliderRef.current?.slickPlay()}
      >
        {/* Left gradient overlay */}
        <div className="absolute left-0 top-0 h-full w-30 z-10 pointer-events-none bg-gradient-to-r from-[#f8f5f5] to-transparent"></div>
        {/* Right gradient overlay */}
        <div className="absolute right-0 top-0 h-full w-30 z-10 pointer-events-none bg-gradient-to-l from-[#f8f5f5] to-transparent"></div>

        <Slider ref={sliderRef} {...settings}>
          {images.map((img, index) => (
            <div key={index} className="px-2">
              <div className="w-full h-48 flex justify-center items-center bg-transparent rounded-xl overflow-hidden">
                <img
                  src={img}
                  alt={`slide-${index}`}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </>
  );
};

export default Carousel;
