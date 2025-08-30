import React from "react";
import { FaStar } from "react-icons/fa";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Navbar from "./Navbar";

const Header = () => {

const images = [
    "./images/p1.png",
    "./images/p2.png",
    "./images/p3.png",
    "./images/p4.png",
    "./images/p5.png", 
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    fade:true,
  };

  return (
    <>
      <section className="bg-[#f8f5f5]  pb-16 mt-0">
        <Navbar />

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-5">
          {/* Top Heading */}
          <h1 className="text-4xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-black leading-snug">
            Your AI Powered Future, 
            <p className="text-black -mt-2 sm:-mt-3 md:-mt-4 lg:-mt-6">
            Starts at Masai.</p>
          </h1>
          <p className="text-2xl sm:text-3xl md:text-3xl text-red-600 font-bold ">
            Excel with India’s top outcome based platform
          </p>

          {/* Content Section */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            
            
            <div className="order-1 lg:order-2 flex justify-center items-center">
            <Slider {...settings} className="w-full max-w-[600px]">
             {images.map((img, index) => (
            <div key={index} className="flex justify-center items-center">
             <img
              src={img}
              alt={`Slide ${index + 1}`}
              className="w-[350px] sm:w-[450px] md:w-[550px] lg:w-[600px] h-auto object-contain"
             />
              </div>
            ))}
            </Slider>
          </div>

            {/* Stats below image in small screen */}
            <div className="order-2 lg:order-1 grid grid-cols-2 w-full sm:grid-cols-3 gap-6 sm:gap-8">
              <div className="bg-white shadow-lg rounded-2xl p-4 sm:p-6 text-center border border-red-300 col-span-2 sm:col-span-1 w-[95%] mx-auto">
                <h3 className="text-4xl sm:text-4xl font-bold text-red-600">7.1K+</h3>
                <p className="text-xl sm:text-base font-semibold mt-2">Careers Transformed</p>
              </div>

              <div className="bg-white shadow-lg rounded-2xl p-6 sm:p-8 text-center border border-red-300 col-span-2 sm:col-span-1">
                <h3 className="text-4xl sm:text-4xl font-bold text-red-600">2.5K+</h3>
                <p className="text-xl sm:text-base font-semibold mt-2">Placement Partners</p>
              </div>

              <div className="bg-white shadow-lg rounded-2xl p-6 sm:p-8 text-center border border-red-300 col-span-2 sm:col-span-1">
                <h3 className="text-4xl sm:text-4xl font-bold text-red-600">15K+</h3>
                <p className="text-xl sm:text-base font-semibold  mt-2">Students Enrolled</p>
              </div>

              <div className="bg-white shadow-lg rounded-2xl p-6 sm:p-8 text-center col-span-2 sm:col-span-1">
                <h3 className="text-2xl sm:text-3xl font-bold text-red-600">4.6</h3>
                <div className="flex justify-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`${i < 4 ? "text-red-600" : "text-gray-300"} text-base sm:text-xl`}
                    />
                  ))}
                </div>
                <p className="text-lg sm:text-base  mt-3">Google</p>
              </div>

              <div className="bg-white shadow-lg rounded-2xl p-6 sm:p-8 text-center col-span-2 sm:col-span-1">
                <h3 className="text-xl sm:text-3xl font-bold text-red-600">4.93</h3>
                <div className="flex justify-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`${i < 5 ? "text-red-600" : "text-gray-300"} text-base sm:text-xl`}
                    />
                  ))}
                </div>
                <p className="text-lg sm:text-base  mt-3">CourseReport</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Header;
