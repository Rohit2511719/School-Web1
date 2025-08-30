import React, { useState } from "react";

const categories = [
  "Management",
  "Marketing",
  "Software Development",
  "AI/ML",
  "Data Science",
  "Electronics",
];

const courses = [
  {
    id: 1,
    institute: "IIM Sirmaur",
    title: "EDGE: Essentials of Data, GenAI, and Execution",
    duration: "06 months",
    mode: "Online",
    testDate: "31st Aug 2025",
    logo: "./images/s1.svg",
  },
  {
    id: 2,
    institute: "IIM Mumbai",
    title: "Generative AI for Data-Driven Business Decision-Making",
    duration: "02 months",
    mode: "Online",
    testDate: "31st Aug 2025",
    logo: "./images/s2.svg",
  },
  {
    id: 3,
    institute: "Vishlesan i-Hub IIT Patna",
    title: "Product Management and Agentic AI",
    duration: "06 months",
    mode: "Online",
    testDate: "31st Aug 2025",
    logo: "./images/s1.svg",
  },
   {
    id: 4,
    institute: "IIM Sirmaur",
    title: "EDGE: Essentials of Data, GenAI, and Execution",
    duration: "06 months",
    mode: "Online",
    testDate: "31st Aug 2025",
    logo: "./images/s1.svg",
  },
  {
    id: 5,
    institute: "IIM Mumbai",
    title: "Generative AI for Data-Driven Business Decision-Making",
    duration: "02 months",
    mode: "Online",
    testDate: "31st Aug 2025",
    logo: "./images/s2.svg",
  },
  {
    id: 6,
    institute: "Vishlesan i-Hub IIT Patna",
    title: "Product Management and Agentic AI",
    duration: "06 months",
    mode: "Online",
    testDate: "31st Aug 2025",
    logo: "./images/s1.svg",
  },
];

const Courses = () => {
  const [activeTab, setActiveTab] = useState("By Category");
  const [activeCategory, setActiveCategory] = useState("Management");
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % courses.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? courses.length - 1 : prev - 1
    );
  };

  return (
    <div className="px-6 md:px-16 py-10 text-center">
      <h1 className="text-2xl md:text-4xl font-bold text-red-600">Our Courses</h1>
      <p className="text-2xl md:text-5xl font-semibold text-gray-800 mt-2">
        Programs To Help You Upskill
      </p>
      <br />

      {/* Tabs */}
      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={() => setActiveTab("By Category")}
          className={`px-4 md:px-8 py-2 md:py-3 rounded-full font-semibold text-base md:text-2xl cursor-pointer ${
            activeTab === "By Category"
              ? "bg-red-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          By Category
        </button>
        <button
          onClick={() => setActiveTab("By Institute")}
          className={`px-4 md:px-8 py-2 md:py-3 rounded-full font-semibold text-base md:text-2xl cursor-pointer ${
            activeTab === "By Institute"
              ? "bg-red-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          By Institute
        </button>
      </div>

      <hr className="w-full h-2 mt-5" />

      {/* Category Tabs */}
      {activeTab === "By Category" && (
        <div className="flex justify-center gap-6 md:gap-12 mt-6 border-b text-base md:text-xl overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`pb-2 font-medium cursor-pointer ${
                activeCategory === cat
                  ? "text-red-600 border-b-4 border-red-500 "
                  : "text-gray-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Desktop Grid */}
      <div className="hidden md:grid md:grid-cols-3 gap-6 mt-8">
        {courses.map((course) => (
          <div
            key={course.id}
            className="relative bg-white p-6 rounded-4xl shadow overflow-hidden group transition text-left"
          >
            <div className="absolute inset-0 bg-red-600 scale-0 origin-bottom-right group-hover:scale-100 transition-transform duration-200 ease-in-out"></div>
            <div className="relative z-10">
              <div className="flex justify-center">
                <img
                  src={course.logo}
                  alt={course.institute}
                  className="w-16 h-16 object-contain"
                />
              </div>
              <h3 className="mt-4 font-semibold text-lg text-gray-500 group-hover:text-white transition">
                {course.institute}
              </h3>
              <p className="mt-2 font-bold group-hover:text-white transition">
                {course.title}
              </p>
              <p className="mt-2 text-gray-600 group-hover:text-gray-200 transition">
                {course.duration} | {course.mode}
              </p>
              <p className="mt-1 text-gray-700 group-hover:text-gray-100 transition">
                Qualifier test -{" "}
                <span className="font-bold">{course.testDate}</span>
              </p>
              <div className="flex gap-3 mt-4">
                <button className="bg-red-600 text-white px-4 py-2 rounded-full font-semibold transition group-hover:bg-white group-hover:text-red-600">
                  Learn more →
                </button>
                <button className="border border-red-600 text-red-600 px-4 py-2 rounded-full font-semibold transition group-hover:bg-red-600 group-hover:text-white group-hover:border-white">
                  Brochure →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Slider */}
<div className="md:hidden mt-8 relative overflow-hidden">
  <div
    className="flex transition-transform duration-500"
    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
  >
    {courses.map((course) => (
      <div key={course.id} className="min-w-full px-4">
        <div className="relative bg-white p-6 rounded-3xl shadow text-left group overflow-hidden">
          {/* Hover background */}
          <div className="absolute inset-0 bg-red-600 scale-0 origin-bottom-right group-hover:scale-100 transition-transform duration-200 ease-in-out"></div>

          {/* Content */}
          <div className="relative z-10">
            <div className="flex justify-center">
              <img
                src={course.logo}
                alt={course.institute}
                className="w-16 h-16 object-contain"
              />
            </div>
            <h3 className="mt-4 font-semibold text-lg text-gray-500 group-hover:text-white transition">
              {course.institute}
            </h3>
            <p className="mt-2 font-bold group-hover:text-white transition">
              {course.title}
            </p>
            <p className="mt-2 text-gray-600 group-hover:text-gray-200 transition">
              {course.duration} | {course.mode}
            </p>
            <p className="mt-1 text-gray-700 group-hover:text-gray-100 transition">
              Qualifier test -{" "}
              <span className="font-bold">{course.testDate}</span>
            </p>
            <div className="flex gap-3 mt-4">
              <button className="bg-red-600 text-white px-4 py-2 rounded-full font-semibold transition group-hover:bg-white group-hover:text-red-600">
                Learn more →
              </button>
              <button className="border border-red-600 text-red-600 px-4 py-2 rounded-full font-semibold transition group-hover:bg-red-600 group-hover:text-white group-hover:border-white">
                Brochure →
              </button>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>

  {/* Slider Buttons */}
  <div className="flex justify-between mt-4">
    <button
      onClick={prevSlide}
      className="px-4 py-2 bg-gray-200 rounded-full font-semibold"
    >
      ← Prev
    </button>
    <button
      onClick={nextSlide}
      className="px-4 py-2 bg-gray-200 rounded-full font-semibold"
    >
      Next →
    </button>
  </div>
</div>

    </div>
  );
};

export default Courses;
