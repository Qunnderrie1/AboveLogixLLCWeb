import React from 'react'
import { ArrowUpRight, Globe, CodeXml } from "lucide-react";
import jobTracker from "../Images/mockup-1.png";
import mortgageCalculator from "../Images/mockup-1.png";

const projects = [
    {
        id: 1,
        title: "Job Tracker Web App",
        category: "Web Application",
        description:
            "A modern job tracking platform designed to help job seekers organize applications, monitor progress, and manage their job search.",
        image: jobTracker,
        technologies: ["React", "JavaScript"],
        url: "https://jobtrackerwebapp.onrender.com/",
    },
    {
        id: 2,
        title: "Mortgage Calculator",
        category: "Web Application",
        description:
            "An intuitive mortgage calculator that helps users estimate monthly mortgage payments and make informed financial decisions.",
        image: mortgageCalculator,
        technologies: ["React", "JavaScript"],
        url: "https://qunnderrie1.github.io/MortgageCalculatorApp/",
    },
];

const Portfolio = () => {
    return (
        <section id="portfolio" className="w-full px-6 py-20 md:py-28">
            <div className="mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mx-auto max-w-3xl text-center">

                    <div className="inline-flex rounded-full
            bg-gradient-to-r from-purple-600
            to-orange-500 p-px">

                        <span className="rounded-full bg-[#050319]
              px-6 py-2 text-xs font-semibold uppercase
              tracking-[0.3em] text-white">
                            Our Work
                        </span>
                    </div>

                    <h2 className="mt-6 text-3xl font-bold
            tracking-tight text-white sm:text-4xl
            md:text-5xl lg:text-6xl">

                        Projects We Are{" "}

                        <span className="bg-gradient-to-r
              from-orange-400 via-orange-500
              to-purple-600 bg-clip-text text-transparent">
                            Proud Of
                        </span>

                    </h2>

                    <div className="mx-auto mt-6 h-1 w-28
            rounded-full bg-gradient-to-r
            from-purple-600 to-orange-500"
                    />

                    <p className="mt-6 text-base leading-8
            text-gray-400 md:text-lg">

                        Explore our work and discover how we turn
                        innovative ideas into functional, modern,
                        and user-focused digital experiences.

                    </p>
                </div>

                {/* Project Cards */}
                <div className="mt-14 grid grid-cols-1
          gap-8 lg:grid-cols-2">

                    {projects.map((project, index) => (
                        <article
                            key={project.id}
                            className="group rounded-3xl
                bg-gradient-to-br from-purple-600
                via-purple-950 to-orange-500 p-px
                transition-all duration-500
                hover:-translate-y-2
                hover:shadow-[0_0_35px_rgba(168,85,247,0.25)]"
                        >

                            <div className="flex h-full flex-col
                overflow-hidden rounded-3xl bg-[#0c071b]">

                                {/* Project Image */}
                                <div className="relative flex h-72
                  items-center justify-center
                  overflow-hidden border-b
                  border-purple-500/20 sm:h-80">

                                    {/* Glow Effect */}
                                    <div className={`pointer-events-none
                    absolute h-56 w-56 rounded-full
                    opacity-30 blur-[90px]
                    ${index % 2 === 0
                                            ? "bg-purple-600"
                                            : "bg-orange-500"}`}
                                    />

                                    {/* Project Number */}
                                    <span className="absolute left-5 top-5
                    text-xs font-semibold tracking-widest
                    text-purple-400">
                                        PROJECT 0{index + 1}
                                    </span>

                                    <img
                                        src={project.image}
                                        alt={`${project.title} application preview`}
                                        loading="lazy"
                                        className="relative z-10 h-[85%]
                      max-w-[85%] object-contain
                      drop-shadow-2xl transition-transform
                      duration-500 group-hover:scale-110"
                                    />

                                </div>

                                {/* Project Information */}
                                <div className="flex flex-1 flex-col
                  p-6 md:p-8">

                                    <span className="inline-flex w-fit
                    items-center gap-2 rounded-full
                    border border-purple-500/30
                    bg-purple-500/10 px-4 py-1.5
                    text-xs font-medium text-purple-400">

                                        <Globe size={14} />
                                        {project.category}

                                    </span>

                                    <h3 className="mt-5 text-2xl font-bold
                    text-white md:text-3xl">

                                        {project.title}

                                    </h3>

                                    <p className="mt-4 text-sm leading-7
                    text-gray-400 md:text-base">

                                        {project.description}

                                    </p>

                                    {/* Technologies */}
                                    <div className="mt-6 flex flex-wrap gap-2">

                                        {project.technologies.map((technology) => (
                                            <span
                                                key={technology}
                                                className="inline-flex items-center
                          gap-2 rounded-lg border
                          border-white/10 bg-white/5
                          px-3 py-2 text-xs text-gray-300"
                                            >
                                                <CodeXml
                                                    size={14}
                                                    className="text-orange-400"
                                                />

                                                {technology}

                                            </span>
                                        ))}

                                    </div>

                                    {/* Card Footer */}
                                    <div className="mt-auto pt-8">

                                        <div className="mb-6 h-px
                      bg-gradient-to-r from-purple-500/40
                      via-white/10 to-orange-500/40"
                                        />

                                        {project.url ? (
                                            <a
                                                href={project.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center
                          gap-3 rounded-full bg-gradient-to-r
                          from-purple-600 to-orange-500
                          px-6 py-3 text-sm font-semibold
                          text-white transition-all duration-300
                          hover:shadow-[0_0_25px_#9333ea66]"
                                            >
                                                Launch Project
                                                <ArrowUpRight size={18} />
                                            </a>
                                        ) : (
                                            <span className="inline-flex items-center
                        gap-2 text-sm text-gray-400">
                                                Project preview
                                            </span>
                                        )}

                                    </div>

                                </div>
                            </div>
                        </article>
                    ))}

                </div>

                {/* Bottom Divider */}
                <div className="mt-20 h-px w-full
          bg-gradient-to-r from-transparent
          via-purple-500/50 to-transparent"
                />

            </div>
        </section>
    );
};

export default Portfolio;
