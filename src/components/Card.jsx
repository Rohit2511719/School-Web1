import React, { useState } from "react";
import { FaArrowDown,  FaArrowUp } from "react-icons/fa";

const Cards = [
  {
    name: "Mayuri Samanta",
    role: "Fresher to SDE1 at LogWinTech Pvt. Ltd.",
    text: "Mayuri comes from Navsari, near Surat in Gujarat. Lorem Ipsum text. Pratham, from a quiet town in Dehradun, Uttarakhand surrounded by hills, always had a passion for coding. He loved numbers and science since he was young and wanted to pursue Computer Science Engineering after school. However, his family couldn’t afford it. So, Pratham took matters into his own hands. He worked at the Survey of India during the day and pursued a degree in Mathematics at night. Amidst this, he found Masai—a chance to learn software engineering without financial strain. His family wanted him to aim for a secure government job, but Pratham’s heart was set on tech. It took time, but eventually, his mom supported his decision to join Masai. In July 2022, Pratham joined Masai. The atmosphere was charged with the same goals—code, career, change. His IA, Chetan, helped ease his mom’s worries in the beginning. He remembered a friend who cracked IIT and guided him into backend development. “No big degrees needed,” his friend had said. Pratham dove into Java basics and web development. The 9-9-6 routine felt like boot camp with code. Switching between backend and frontend assignments fried his brain, but Masai’s spirit and tutors kept him going. Communication classes turned him from a fumbling introvert into a confident speaker. Isha Kataria and other soft skills instructors helped him express his ideas. From student to professional, the transition brought growth. In his first tech job at Cure Foods Pvt Ltd (Eatfit), he combined backend and user experience, creating seamless digital experiences. His manager guided him, and he was surrounded by logical and creative techies. Now a full-stack developer, Pratham’s thirst for knowledge remains unquenched. Java, Spring Boot, and other languages beckon. Though his time at Masai has ended, his journey in tech is just beginning..",
    image: "https://randomuser.me/api/portraits/women/50.jpg",
  },
  {
    name: "Rohit Sharma",
    role: "SDE1 at HCL",
    text: "Pratham, from a quiet town in Dehradun, Uttarakhand surrounded by hills, always had a passion for coding. He loved numbers and science since he was young and wanted to pursue Computer Science Engineering after school. However, his family couldn’t afford it. So, Pratham took matters into his own hands. He worked at the Survey of India during the day and pursued a degree in Mathematics at night. Amidst this, he found Masai—a chance to learn software engineering without financial strain. His family wanted him to aim for a secure government job, but Pratham’s heart was set on tech. It took time, but eventually, his mom supported his decision to join Masai. In July 2022, Pratham joined Masai. The atmosphere was charged with the same goals—code, career, change. His IA, Chetan, helped ease his mom’s worries in the beginning. He remembered a friend who cracked IIT and guided him into backend development. “No big degrees needed,” his friend had said. Pratham dove into Java basics and web development. The 9-9-6 routine felt like boot camp with code. Switching between backend and frontend assignments fried his brain, but Masai’s spirit and tutors kept him going. Communication classes turned him from a fumbling introvert into a confident speaker. Isha Kataria and other soft skills instructors helped him express his ideas. From student to professional, the transition brought growth. In his first tech job at Cure Foods Pvt Ltd (Eatfit), he combined backend and user experience, creating seamless digital experiences. His manager guided him, and he was surrounded by logical and creative techies. Now a full-stack developer, Pratham’s thirst for knowledge remains unquenched. Java, Spring Boot, and other languages beckon. Though his time at Masai has ended, his journey in tech is just beginning",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    name: "Priya Verma",
    role: "Frontend Developer at TCS",
    text: "Coming from a non-tech background, I never thought I could build a career in software...",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
    {
    name: "Mayuri Samanta",
    role: "Fresher to SDE1 at LogWinTech Pvt. Ltd.",
    text: "Mayuri comes from Navsari, near Surat in Gujarat. Lorem Ipsum text...",
    image: "https://randomuser.me/api/portraits/women/50.jpg",
  },
  {
    name: "Rohit Sharma",
    role: "SDE1 at HCL",
    text: "I transitioned from being a delivery partner to becoming a software engineer. Lorem Ipsum text...",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    name: "Priya Verma",
    role: "Frontend Developer at TCS",
    text: "Coming from a non-tech background, I never thought I could build a career in software...",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
];

const Card = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState("next"); 

  const nextCard = () => {
    setDirection("next");
    setCurrent((prev) => (prev + 1) % Cards.length);
  };
  const prevCard = () => {
    setDirection("prev");
    setCurrent((prev) => (prev - 1 + Cards.length) % Cards.length);
  };

  return (
    <section className=" from-white py-16">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
          Shaping Success Stories Since 2019 <br />
          <span>Your Goal. Our Mission</span>
        </h2>

        <div className="relative mt-12 h-[360px] flex justify-center items-center">
          {Cards.map((card, index) => {
            let position = "translate-y-10 opacity-0 scale-90 z-10";

            if (index === current) {
              position =
                direction === "next"
                  ? "translate-y-0 opacity-100 scale-100 z-30"
                  : "translate-y-0 opacity-100 scale-100 z-30";
            } else if (index === (current - 1 + Cards.length) % Cards.length) {
              position =
                direction === "next"
                  ? "translate-y-12 opacity-0 scale-95 z-20" // active card sliding down
                  : "translate-y-0 opacity-100 scale-100 z-20"; // previous card comes forward
            } else {
              position = "-translate-y-6 opacity-90 scale-95 z-10"; // rest in background
            }

            return (
              <div
                key={index}
                className={`absolute w-full flex justify-center items-center transition-all duration-700 transform ${position}`}
              >
                <div className="max-w-6xl w-full bg-white rounded-3xl border border-red-300 p-8 h-[300px] flex flex-col justify-between shadow-[0_10px_25px_rgba(239,68,68,0.5)]">
                  <p className="text-gray-600 text-lg italic leading-relaxed overflow-y-auto">
                    {card.text}
                  </p>
                  <div className="flex items-center gap-3 mt-4">
                    <img
                      src={card.image}
                      alt={card.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-red-600 text-lg">{card.name}</h4>
                      <p className="text-sm text-gray-500">{card.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Arrow Buttons */}
        <div className="mt-8 flex justify-center gap-6">
          <button
            onClick={prevCard}
            className="bg-white border border-red-500 text-red-700 p-4 rounded-full hover:bg-red-600 hover:text-white transition cursor-pointer"
          >
            <FaArrowUp size={15} />
          </button>
          <button
            onClick={nextCard}
            className="bg-white text-red-700 border border-red-700 p-4 rounded-full hover:bg-red-600 hover:text-white transition cursor-pointer"
          >
            <FaArrowDown size={15} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Card;
