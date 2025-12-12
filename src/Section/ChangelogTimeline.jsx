import React from "react";
import { FiBox } from "react-icons/fi";

const timelineData = [
  {
    tag: "Product",
    title: "All-New Savings Tracking Dashboard for Your Business",
    date: "Nov 28, 2024",
    image:
      "https://framerusercontent.com/images/DuPJlG5NOfnDFCkFKZyPhsmpMY.svg?scale-down-to=1024",
    paragraphs: [
      "We've introduced a powerful new dashboard that makes tracking your savings easier than ever.",
      "Monitor cost reductions, visualize key financial metrics, and gain deeper insights into your cash flow performance.",
      "Designed to streamline your decision-making, it’s a tool built to help your business grow smarter."
    ]
  },

  {
    tag: "Product",
    title: "Enhanced Competitor Comparison Tool for Better Insights",
    date: "Oct 21, 2024",
    image:
      "https://framerusercontent.com/images/H4JjQ4PE26wpXn9qoxGfvuMFbE.svg?scale-down-to=1024",
    paragraphs: [
      "Our upgraded competitor comparison tool gives you an edge in evaluating the market.",
      "Compare prices, features, and benefits side by side, and clearly see how our solution outperforms others.",
      "With improved clarity and actionable insights, making the right choice for your business is now easier than ever."
    ]
  },

  {
    tag: "Update",
    title: "New Analytics Performance Overview",
    date: "Sep 10, 2024",
    image:
      "https://framerusercontent.com/images/dnleWT4OGUEIMp4DxoSvtLuUUbU.svg",
    paragraphs: [
      "Introducing enhanced performance analytics designed to give you a complete overview of your business growth.",
      "Track key KPIs, identify operational bottlenecks, and visualize long-term trends effortlessly.",
      "This update empowers teams to make data-informed decisions with confidence."
    ]
  }
];

export default function TimelineWithPreview() {
  return (
    <section className="w-full py-24 bg-gradient-to-br from-white to-[#f5ffef] px-6 md:px-12 relative">
      <div className="max-w-6xl mx-auto relative">

        {/* Vertical Timeline Line */}
        <div className="absolute left-8 md:left-10 top-0 bottom-0 w-[2px] bg-[#dfeecd]" />

        <div className="flex flex-col gap-40">
          {timelineData.map((item, index) => (
            <div key={index} className="flex flex-col gap-16">

              {/* TOP: Content + Image */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative">

                {/* LEFT — Content */}
                <div className="relative pl-16 md:pl-20">
                  {/* Dot */}
                  <div className="absolute left-6 md:left-9 top-2 w-5 h-5 rounded-md bg-[#e6f5c9] border border-[#d6ebb8]" />

                  {/* Tag */}
                  <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
                    <FiBox className="text-[#8bc63e]" />
                    {item.tag}
                  </div>

                  {/* Title */}
                  <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 leading-snug">
                    {item.title}
                  </h2>

                  {/* Date */}
                  <p className="text-gray-500 text-sm mt-3">{item.date}</p>
                </div>

                {/* RIGHT — Preview Card */}
                <div className="relative">
                  <div
                    className="
                      bg-white rounded-2xl shadow-sm border border-[#eef5e3]
                      p-5 md:p-8 w-full flex flex-col gap-6
                    "
                  >
                    <h3 className="text-lg font-semibold text-gray-800">
                      Preview
                    </h3>

                    {/* Image Box */}
                    <div
                      className="
                        w-full h-52 md:h-64 rounded-xl overflow-hidden
                        bg-gradient-to-b from-[#e7ffdd] to-[#fafff7]
                        border border-[#d7ebcb]
                        shadow-[0_4px_12px_rgba(0,0,0,0.04)]
                        flex items-center justify-center
                      "
                    >
                      <img
                        src={item.image}
                        alt="preview"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                </div>

              </div>

              {/* BOTTOM: Paragraphs — centered on mobile, right-aligned on md+ */}
              <div className="flex justify-center md:justify-end mt-2">
                <div className="max-w-xl w-full text-center md:text-right flex flex-col gap-10">
                  {item.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="text-[#4b4b4b] text-[17px] italic leading-relaxed md:leading-[1.9] tracking-wide"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
