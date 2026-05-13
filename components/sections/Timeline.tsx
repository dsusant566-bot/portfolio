'use client';

import React from 'react';

const experiences = [
  {
    title: "Web & Digital Solutions",
    company: "Suronno Enterprises",
    duration: "2024 - Present",
    description: [
      "Custom Business Websites, Portfolio building, and E-commerce solutions.",
      "Lead Generation Automation using AI, n8n, and Telegram integrations.",
      "Professional Web App maintenance and Hybrid App development."
    ],
    service: "Web Development"
  },
  {
    title: "Financial & Loan Advisor",
    company: "Personal Consultancy",
    duration: "2024 - Present",
    description: [
      "Home, Business, and Personal Loan processing and consultancy.",
      "Life & General Insurance planning and strategic investment advisory.",
      "Comprehensive financial guidance based on 14+ years of market expertise."
    ],
    service: "Finance & Loans"
  },
  {
    title: "Property Advisor",
    company: "Real Estate & Development",
    duration: "2024 - Present",
    description: [
      "Property Resale, Wholesale, and professional Real Estate documentation.",
      "Specialized advisory for residential and commercial property investments.",
      "Construction liaison for major local development projects."
    ],
    service: "Property"
  },
  {
    title: "Sales & Business Leadership",
    company: "Telecom, EV & Solar Industries",
    duration: "2010 - 2024",
    description: [
      "14+ years of experience in leadership roles across India.",
      "Expertise in scaling business operations and sales team management.",
      "Strategic business consultant for renewable energy and tech segments."
    ],
    service: null
  }
];

const Timeline = () => {
  const triggerInquiry = (serviceName: string) => {
    if (typeof window !== 'undefined') {
      const event = new CustomEvent('open-inquiry-modal', { 
        detail: { service: serviceName } 
      });
      window.dispatchEvent(event);
    }
  };

  return (
    <section className="py-20 px-6 bg-transparent" id="experience">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-white">Experience</h2>
        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <div 
              key={idx}
              onClick={() => exp.service && triggerInquiry(exp.service)}
              className={`relative pl-8 border-l-2 border-zinc-800 transition-all group ${exp.service ? 'cursor-pointer' : ''}`}
            >
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-zinc-800 group-hover:bg-blue-500 transition-colors" />
              
              <div className="flex flex-wrap justify-between items-center mb-2 gap-2">
                <h3 className={`text-2xl font-bold transition-colors ${exp.service ? 'group-hover:text-blue-400' : 'text-zinc-200'}`}>
                  {exp.title}
                </h3>
                <span className="text-sm font-mono text-zinc-500 bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-full">
                  {exp.duration}
                </span>
              </div>
              
              <p className="text-zinc-400 font-medium mb-4">{exp.company}</p>
              
              <ul className="space-y-2">
                {exp.description.map((point, i) => (
                  <li key={i} className="text-zinc-500 flex items-start text-sm md:text-base leading-relaxed">
                    <span className="mr-2 mt-2 h-1 w-1 rounded-full bg-zinc-700 shrink-0 group-hover:bg-blue-500" />
                    {point}
                  </li>
                ))}
              </ul>

              {exp.service && (
                <p className="mt-4 text-xs font-bold text-blue-500 tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                  Click to Get Started →
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;