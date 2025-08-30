import React from "react";

const reports = [
  {
    title: "The State of AI: Global Survey 2025",
    points: [
      "Organizational Changes to Harness Generative AI",
      "Redesigning Workflows for AI Integration",
      "Senior Leadership Roles in AI Governance",
      "Driving Bottom-Line Impact Through AI",
      "The survey highlights how organizations are beginning to take steps that drive bottom-line impact—for example, redesigning workflows as they deploy generative AI and placing senior leaders in critical roles overseeing AI governance.",
    ],
    publisher: "McKinsey & Company",
    name: "State Of AI Report 2025",
    image: "./images/a1.webp",
  },
  {
    title: "Artificial Intelligence Index Report 2025",
    points: [
      "AI’s Societal Impact Deepens Across Sectors",
      "Inference Costs Decline, Democratizing AI Access",
      "Global Surge in AI Research and Patents",
      "Corporate Emphasis on Responsible AI Practices",
      "The report provides detailed analyses of AI hardware advancements, inference cost estimations, and trends in AI publications and patents.",
    ],
    
  },
  {
    title: "Artificial Intelligence Market Size and Forecast",
    points: [
      "AI Market Valued at $279.22 Billion in 2024",
      "Projected CAGR of 35.9% from 2025 to 2030",
      "AI Integration Across Diverse Industry Verticals",
      "Innovations Driving AI Adoption",
      "The AI market is expected to grow from $279.22 billion in 2024 to $1,811.75 billion by 2030.",
    ],
    publisher: "Grand View Research",
    name: "Grand View Research AI Market Analysis",
    image: "./images/a2.webp",
  },
  {
    title: "Adobe 2025 AI and Digital Trends Report",
    points: [
      "AI as a Catalyst for Business Growth",
      "Personalized Customer Engagement Through AI",
      "Generative AI Enhancing Operational Efficiency",
      "Navigating Privacy and AI Adoption Complexities",
      "61% agree that enhancing customer experiences remains the top driver of AI adoption.",
    ],
   
  },
];

const AIReports = () => {
  return (
    <>
      <h1 className="text-4xl text-center font-bold mb-8">Why AI & Why Now?</h1>
      <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {/* First Column */}
          <div className="flex flex-col gap-6">
            <ReportCard report={reports[0]} />
            <ImageCard image={reports[0].image} /> {/* Chhota image div */}
          </div>

          {/* Second Column */}
          <div className="flex flex-col gap-6">
            <StatCard />
            <ReportCard report={reports[1]} />
          </div>

          {/* Third Column */}
          <div className="flex flex-col gap-6">
            <ReportCard report={reports[2]} />
            <ImageCard image={reports[2].image} /> {/* Chhota image div */}
          </div>

          {/* Fourth Column */}
          <div className="flex flex-col gap-6">
            <StatCard2/>
            <ReportCard report={reports[3]} />
            
          </div>
        </div>
      </div>
    </>
  );
};

// ReportCard component
const ReportCard = ({ report }) => (
  <div className="bg-white shadow-md rounded-2xl overflow-hidden flex flex-col">
    <div className="p-6 flex flex-col flex-1">
      <h2 className="text-lg font-bold mb-2">{report.title}</h2>
      <ul className="list-disc ml-5 text-gray-700 space-y-1 flex-1">
        {report.points.map((point, idx) => (
          <li key={idx}>{point}</li>
        ))}
      </ul>
      <div className="mt-4 text-sm text-gray-600">
        <p><span className="font-semibold">Publisher:</span> {report.publisher}</p>
        <p><span className="font-semibold">Name:</span> {report.name}</p>
      </div>
    </div>
  </div>
);

// StatCard component
const StatCard = () => (
  <div className="bg-gradient-to-r from-red-500 to-red-700 text-white shadow-md rounded-2xl flex items-center justify-center text-center p-6 h-40">
    <h2 className="text-3xl font-bold">
      65% <br />
      <span className="text-sm font-normal">
        of senior executives identify AI and predictive analytics as primary contributors to growth in 2025
      </span>
    </h2>
  </div>
);

const StatCard2=()=>(
  <div className="bg-gradient-to-r from-red-500 to-red-700 text-white shadow-md rounded-2xl flex items-center justify-center text-center p-6 h-40">
    <h2 className="text-3xl font-bold">
      35.9% <br/>
      <span className="text-sm font-normal">
        Global Market CAGR
        <p>2025 -2030</p>
      </span>
    </h2>
  </div>
);

// ImageCard component 
const ImageCard = ({ image }) => (
  <div className="bg-white shadow-md rounded-2xl overflow-hidden h-40 flex items-center justify-center">
    <img src={image} alt="AI Report" className="h-full w-full object-cover rounded-2xl" />
  </div>
);

export default AIReports;
