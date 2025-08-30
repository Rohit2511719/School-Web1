import React, { useEffect, useRef, useState } from "react";

const images = [
  "./images/carousel2/c1.webp",
  "./images/carousel2/c2.svg",
  "./images/carousel2/c3.webp",
  "./images/carousel2/c4.webp",
  "./images/carousel2/c5.webp",
  "./images/carousel2/c6.svg",
  "./images/carousel2/c7.jpeg",
  "./images/carousel2/c8.jpeg",
  "./images/carousel2/c9.webp",
  "./images/carousel2/c10.jpeg",
  "./images/carousel2/c11.webp",
  "./images/carousel2/c12.png",
  "./images/carousel2/c13.webp",
  "./images/carousel2/c14.webp",
  "./images/carousel2/c15.webp",
  "./images/carousel2/c16.webp",
];

const Carousel2 = () => {
  const [pauseRow1, setPauseRow1] = useState(false);
  const [pauseRow2, setPauseRow2] = useState(false);
  const [offset1, setOffset1] = useState(0);
  const [offset2, setOffset2] = useState(0);
  const requestRef = useRef();
  const containerRef = useRef(null);

  const speed = 1; // movement speed
  const [imgWidth, setImgWidth] = useState(120); // dynamic img width

  // --- calculate image size dynamically based on screen width ---
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setImgWidth(70); // small screen (mobile)
      } else if (window.innerWidth < 1024) {
        setImgWidth(100); // tablet
      } else {
        setImgWidth(140); // desktop
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // --- animation loop ---
  useEffect(() => {
    const animate = () => {
      if (!pauseRow1) {
        setOffset1((prev) =>
          prev <= -images.length * (imgWidth + 40) ? 0 : prev - speed
        );
      }
      if (!pauseRow2) {
        setOffset2((prev) =>
          prev >= images.length * (imgWidth + 40) ? 0 : prev + speed
        );
      }
      requestRef.current = requestAnimationFrame(animate);
    };
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [pauseRow1, pauseRow2, imgWidth]);

  return (
    <div className="py-10 relative bg-transparent" ref={containerRef}>
      <h1 className="text-2xl md:text-4xl font-bold text-center mb-8">
        Our Alumni Work At
      </h1>

      {/* Row 1 */}
      <div
        className="overflow-hidden w-full relative h-28 md:h-40"
        onMouseEnter={() => setPauseRow1(true)}
        onMouseLeave={() => setPauseRow1(false)}
      >
        {/* Fades */}
        <div className="absolute left-0 top-0 h-full w-16 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 h-full w-16 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <div
          className="flex absolute gap-6 md:gap-10"
          style={{ transform: `translateX(${offset1}px)` }}
        >
          {[...images, ...images].map((img, i) => (
            <img
              key={i}
              src={img}
              alt=""
              style={{ width: imgWidth, height: imgWidth }}
              className="object-contain rounded-full border border-gray-200 bg-white p-2 md:p-3 shadow"
            />
          ))}
        </div>
      </div>

      {/* Row 2 */}
      <div
        className="overflow-hidden w-full relative h-28 md:h-40 mt-8 md:mt-10"
        onMouseEnter={() => setPauseRow2(true)}
        onMouseLeave={() => setPauseRow2(false)}
      >
        {/* Fades */}
        <div className="absolute left-0 top-0 h-full w-16 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 h-full w-16 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <div
          className="flex absolute gap-6 md:gap-10"
          style={{ transform: `translateX(${offset2 - 900}px)` }}
        >
          {[...images, ...images].map((img, i) => (
            <img
              key={i}
              src={img}
              alt=""
              style={{ width: imgWidth, height: imgWidth }}
              className="object-contain rounded-full border border-gray-200 bg-white p-2 md:p-3 shadow"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Carousel2;
