import React from 'react'
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAngleDown, faArrowUp, faPlus } from '@fortawesome/free-solid-svg-icons'

import { useState } from "react";
import {
    Laptop,
    Tag,
    Users,
    ChartNoAxesCombined,
    Headset,
    ChevronDown,
    MessageCircle,
} from "lucide-react";

const faqs = [
    {
        id: 1,
        icon: Laptop,
        question: "How long does it take to build a website or mobile app?",
        answer:
            "Every project timeline depends on the complexity, features, and scope of work. Simple websites can take a few days to a few weeks, while custom web applications or mobile apps may take several weeks or longer. At Above LogiX, we focus on delivering clean, scalable, and high-quality solutions while keeping you updated throughout the entire process.",
    },
    {
        id: 2,
        icon: Tag,
        question: "How much do your services cost?",
        answer:
            "Our website development packages start at $499. Pricing depends on the complexity, functionality, and requirements of your project. We also offer custom quotes for web applications, mobile applications, and advanced software solutions.",
    },
    {
        id: 3,
        icon: Users,
        question: "Do you work with small businesses and startups?",
        answer:
            "Absolutely! We work with entrepreneurs, startups, and businesses of all sizes. Our goal is to deliver professional, scalable digital solutions tailored to your business needs and goals.",
    },
    {
        id: 4,
        icon: ChartNoAxesCombined,
        question: "Will my website be mobile-friendly and SEO optimized?",
        answer:
            "Yes. Our websites are designed to be responsive across desktops, tablets, and mobile devices. SEO setup and performance optimization are provided according to your selected development package.",
    },
    {
        id: 5,
        icon: Headset,
        question: "Do you provide support after the project is completed?",
        answer:
            "Yes. We provide post-launch support based on your selected package. Additional maintenance, updates, and ongoing technical support can be arranged according to your business needs.",
    },
];

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const toggleFAQ = (index) => {
        setActiveIndex((previous) =>
            previous === index ? null : index
        );
    };

    return (
        <section
            id="faq"
            className="w-full px-6 py-20 md:py-28"
        >
            <div className="mx-auto grid max-w-7xl
        grid-cols-1 items-start gap-12
        lg:grid-cols-[1fr_1.8fr] lg:gap-16">

                {/* Left Section */}
                <div className="relative">

                    {/* FAQ Label */}
                    <div className="inline-flex rounded-full
            bg-gradient-to-r from-fuchsia-500
            via-pink-500 to-orange-500 p-[2px]">

                        <span className="rounded-full bg-[#050319]
              px-7 py-2 text-sm font-bold uppercase
              tracking-[0.35em] text-white">

                            FAQ

                        </span>
                    </div>

                    {/* Main Heading */}
                    <h2 className="mt-6 text-4xl font-extrabold
            leading-tight tracking-tight text-white
            sm:text-5xl">

                        Frequently Asked

                        <span className="mt-1 block bg-gradient-to-r
              from-purple-600 via-pink-500
              to-orange-500 bg-clip-text
              text-transparent">

                            Questions

                        </span>

                    </h2>

                    {/* Gradient Underline */}
                    <div className="mt-7 h-1.5 w-36
            rounded-full bg-gradient-to-r
            from-purple-600 via-pink-500
            to-orange-500"
                    />

                    {/* Description */}
                    <p className="mt-6 max-w-md text-base
            leading-8 text-gray-300 md:text-lg">

                        Answers to common questions about our
                        services, process, and development approach.

                    </p>

                    {/* Decorative Chat Illustration */}
                    <div
                        aria-hidden="true"
                        className="relative mx-auto mt-10
              h-64 w-72 lg:mx-0"
                    >

                        {/* Purple Background Glow */}
                        <div className="absolute left-10 top-12
              h-44 w-44 rounded-full bg-purple-600/30
              blur-[65px]"
                        />

                        {/* Orange Chat Bubble */}
                        <div className="absolute bottom-8 right-2
              flex h-28 w-36 rotate-6 items-center
              justify-center rounded-[35px]
              border border-orange-300/60
              bg-gradient-to-br from-orange-400
              via-orange-500 to-orange-700
              shadow-[0_0_35px_rgba(249,115,22,0.35),inset_0_0_15px_rgba(255,255,255,0.25)]">

                            <div className="flex gap-2">
                                {[0, 1, 2].map((dot) => (
                                    <span
                                        key={dot}
                                        className="h-4 w-4 rounded-full
                      bg-white shadow-md"
                                    />
                                ))}
                            </div>

                            {/* Orange Bubble Tail */}
                            <div className="absolute -bottom-2
                right-5 h-7 w-7 rotate-45
                rounded-sm bg-orange-600"
                            />

                        </div>

                        {/* Purple Chat Bubble */}
                        <div className="absolute left-4 top-3
              z-10 flex h-36 w-44 -rotate-6
              items-center justify-center
              rounded-[45px]
              border-2 border-fuchsia-400/60
              bg-gradient-to-br from-fuchsia-500
              via-purple-600 to-purple-800
              shadow-[0_0_40px_rgba(168,85,247,0.4),inset_0_0_25px_rgba(255,255,255,0.25)]">

                            <span className="text-8xl font-extrabold
                text-white drop-shadow-lg">

                                ?

                            </span>

                            {/* Purple Bubble Tail */}
                            <div className="absolute -bottom-3
                left-7 h-9 w-9 rotate-45
                rounded-md bg-purple-700"
                            />

                        </div>

                        {/* Ground Glow */}
                        <div className="absolute bottom-0 left-12
              h-4 w-44 rounded-full
              bg-gradient-to-r from-purple-600
              via-fuchsia-500 to-orange-500
              opacity-70 blur-xl"
                        />

                    </div>
                </div>

                {/* Right Section - Accordion */}
                <div className="space-y-4">

                    {faqs.map((faq, index) => {
                        const Icon = faq.icon;
                        const isOpen = activeIndex === index;

                        return (
                            <article
                                key={faq.id}
                                className={`relative rounded-[22px]
                  transition-all duration-300
                  ${isOpen
                                        ? `bg-gradient-to-br
                         from-orange-500 via-fuchsia-500
                         to-purple-600 p-[3px]
                         shadow-[0_0_30px_rgba(168,85,247,0.3)]`
                                        : `bg-gradient-to-r
                         from-fuchsia-600
                         to-purple-700 p-px
                         hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]`
                                    }`}
                            >

                                {/* Inner Accordion Card */}
                                <div className={`relative overflow-hidden
                  rounded-[19px]
                  ${isOpen
                                        ? "bg-[#120827]"
                                        : "bg-[#0c0a20]"
                                    }`}>

                                    {/* Active Card Glow */}
                                    {isOpen && (
                                        <div className="pointer-events-none
                      absolute -right-12 -top-20
                      h-56 w-56 rounded-full
                      bg-purple-600/40 blur-[85px]"
                                        />
                                    )}

                                    {/* Question Button */}
                                    <h3>
                                        <button
                                            id={`faq-button-${faq.id}`}
                                            type="button"
                                            onClick={() => toggleFAQ(index)}
                                            aria-expanded={isOpen}
                                            aria-controls={`faq-answer-${faq.id}`}
                                            className="relative z-10 flex
                        w-full items-center gap-4
                        px-4 py-4 text-left
                        sm:gap-5 sm:px-6
                        focus-visible:outline
                        focus-visible:outline-2
                        focus-visible:outline-purple-400"
                                        >

                                            {/* Question Icon */}
                                            <span className="flex h-12 w-12
                        shrink-0 items-center
                        justify-center rounded-xl
                        border border-fuchsia-500/40
                        bg-gradient-to-br from-[#521278]
                        via-[#260d49] to-[#59128c]
                        shadow-[inset_0_0_12px_rgba(168,85,247,0.3)]
                        sm:h-14 sm:w-14">

                                                <Icon
                                                    size={27}
                                                    strokeWidth={1.8}
                                                    className="text-white"
                                                    aria-hidden="true"
                                                />

                                            </span>

                                            {/* Question */}
                                            <span className="flex-1
                        text-sm font-bold leading-6
                        text-white sm:text-base
                        xl:text-lg">

                                                {faq.question}

                                            </span>

                                            {/* Expand Icon */}
                                            <ChevronDown
                                                size={25}
                                                strokeWidth={2.5}
                                                aria-hidden="true"
                                                className={`shrink-0 text-white
                          transition-transform duration-300
                          ${isOpen ? "rotate-180" : ""}`}
                                            />

                                        </button>
                                    </h3>

                                    {/* Animated Answer */}
                                    <div
                                        id={`faq-answer-${faq.id}`}
                                        role="region"
                                        aria-labelledby={`faq-button-${faq.id}`}
                                        aria-hidden={!isOpen}
                                        className={`grid transition-all
                      duration-300 ease-in-out
                      ${isOpen
                                                ? "grid-rows-[1fr] opacity-100"
                                                : "grid-rows-[0fr] opacity-0"
                                            }`}
                                    >

                                        <div className="min-h-0 overflow-hidden">

                                            <div className="relative mx-5 mb-6
                        mt-2 flex gap-5 sm:mx-8">

                                                {/* Gradient Answer Border */}
                                                <div className="w-1.5 shrink-0
                          rounded-full bg-gradient-to-b
                          from-pink-500 via-orange-400
                          to-fuchsia-500"
                                                />

                                                <p className="text-sm leading-7
                          text-gray-200 sm:text-base">

                                                    {faq.answer}

                                                </p>

                                            </div>

                                        </div>
                                    </div>

                                </div>
                            </article>
                        );
                    })}

                </div>
            </div>
        </section>
    );
};

export default FAQ;
