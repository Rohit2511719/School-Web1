import React from "react";

const Spotlight = () => {
  return (
    <section className="relative bg-gradient-to-t from-[#7a0000] to-[#d70000] py-12 md:py-16 px-4 md:px-6">
      {/* dotted pattern  */}
      <div className="absolute inset-0 bg-[radial-gradient(white_4px,transparent_1px)] [background-size:20px_20px] opacity-20"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-4xl font-bold text-white text-center mb-8 md:mb-12">
          Masai In Spotlight
        </h2>

        {/* Main Video Section */}
        <div className="flex justify-center mb-8 md:mb-12">
          <div className="w-full md:w-4/5 lg:w-3/4 xl:w-1/2">
            <iframe
              className="rounded-xl shadow-lg w-full aspect-video"
              src="https://www.youtube.com/embed/Sj23Bd3MiX8"
              title="Masai Edtech Story"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-3xl shadow-md text-center cursor-pointer transform transition duration-300 ease-in-out hover:scale-105">
            <img
              src="./images/spotlight/s1.webp"
              alt="The Week"
              className="mx-auto mb-4 mt-3 h-8 md:h-9"
            />
            <p className="text-gray-600 text-sm sm:text-base md:text-lg mt-6">
              Masai Sees 300% Increase In Student Placement Amid Market Jitters
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-3xl shadow-md text-center cursor-pointer transform transition duration-300 ease-in-out hover:scale-105">
            <img
              src="./images/spotlight/s2.webp"
              alt="Business World"
              className="mx-auto mb-4 mt-3 h-8 md:h-9"
            />
            <p className="text-gray-600 text-sm sm:text-base md:text-lg mt-6">
              JobTech Startup Masai School Raises $10 Million In Series B
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-3xl shadow-md text-center cursor-pointer transform transition duration-300 ease-in-out hover:scale-105">
            <img
              src="./images/spotlight/s3.webp"
              alt="CNBC"
              className="mx-auto mb-4 mt-3 h-8 md:h-9 "
            />
            <p className="text-gray-600 text-sm sm:text-base md:text-lg mt-6">
              Masai School targets five-fold revenue growth in three years
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Spotlight;
