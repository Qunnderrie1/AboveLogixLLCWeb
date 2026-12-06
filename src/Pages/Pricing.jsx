import { faCheckCircle } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useInView } from 'framer-motion';
import React, { useRef } from 'react'
import { motion } from 'framer-motion';
import {
    Laptop,
    ChartNoAxesColumnIncreasing,
    Layers,
    Check,
    ArrowRight,
} from "lucide-react";


const plans = [
    {
        id: 1,
        category: "Basic",
        title: "Standard",
        price: "$499",
        icon: Laptop,
        popular: false,
        description:
            "Perfect for small businesses and personal projects.",
        features: [
            "1 - 5 Pages Website",
            "Responsive Design",
            "Basic SEO Setup",
            "Contact Form",
            "1 Revision",
            "7 Days Support",
        ],
    },
    {
        id: 2,
        category: "Standard",
        title: "Business",
        price: "$999+",
        icon: ChartNoAxesColumnIncreasing,
        popular: true,
        description:
            "Ideal for growing businesses and professional websites.",
        features: [
            "Up to 10 Pages",
            "Responsive Design",
            "Advanced SEO Setup",
            "Contact Form",
            "Speed Optimization",
            "2 Revisions",
            "Priority Support",
        ],
    },
    {
        id: 3,
        category: "Premium",
        title: "Enterprise",
        price: "$1,999+",
        icon: Layers,
        popular: false,
        description:
            "For advanced websites and custom functionality.",
        features: [
            "Unlimited Pages",
            "Responsive Design",
            "Advanced SEO Setup",
            "Custom Features & Functionality",
            "Speed Optimization",
            "3 Revisions",
            "Priority Support",
            "Post Launch Support",
        ],
    },
];


const Pricing = () => {

    const ref1 = useRef(null);

    const isInView1 = useInView(ref1, {
        once: true
    })

    const ref2 = useRef(null);

    const isInView2 = useInView(ref2, {
        once: true
    })

    const ref3 = useRef(null);

    const isInView3 = useInView(ref3, {
        once: true
    })

    return (
        <section
            id="pricing"
            className="w-full px-5 py-20 md:py-24"
        >
            <div className="mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mb-16 text-center">

                    {/* Pricing Plans Label */}
                    <div className="inline-flex rounded-full
            bg-gradient-to-r from-fuchsia-500
            via-pink-500 to-orange-500 p-[2px]">

                        <span className="rounded-full bg-[#050319]
              px-6 py-2.5 text-xs font-bold uppercase
              tracking-[0.3em] text-white sm:text-sm">

                            Pricing Plans

                        </span>
                    </div>

                    {/* Main Heading */}
                    <h2 className="mt-5 text-3xl font-extrabold
            tracking-tight text-white sm:text-4xl
            md:text-5xl">

                        Simple, Transparent{" "}

                        <span className="bg-gradient-to-r
              from-purple-600 via-pink-500
              to-orange-500 bg-clip-text
              text-transparent">

                            Pricing

                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-3xl
            text-base text-gray-300 md:text-lg">

                        Choose the right plan for your business.
                        Professional websites, built for growth.

                    </p>

                    {/* Gradient Underline */}
                    <div className="mx-auto mt-5 h-1 w-28
            rounded-full bg-gradient-to-r
            from-purple-600 via-pink-500
            to-orange-500"
                    />

                </div>

                {/* Pricing Grid */}
                <div className="grid grid-cols-1 items-stretch
          gap-x-8 gap-y-12 md:grid-cols-2
          lg:grid-cols-3">

                    {plans.map((plan) => {
                        const Icon = plan.icon;

                        return (
                            <article
                                key={plan.id}
                                className={`group relative rounded-[28px]
                  transition-all duration-300
                  hover:-translate-y-2
                  ${plan.popular
                                        ? `bg-gradient-to-br
                         from-orange-500 via-pink-600
                         to-purple-600 p-[3px]
                         shadow-[0_0_30px_rgba(249,115,22,0.25)]
                         lg:scale-[1.025]`
                                        : `bg-gradient-to-br
                         from-fuchsia-500 via-purple-700
                         to-purple-600 p-[1.5px]`
                                    }`}
                            >

                                {/* Most Popular Label */}
                                {plan.popular && (
                                    <div className="absolute -top-4
                    left-1/2 z-30 -translate-x-1/2
                    whitespace-nowrap rounded-full
                    bg-gradient-to-r from-orange-600
                    to-orange-400 px-5 py-2
                    text-xs font-bold uppercase
                    tracking-wider text-white">

                                        Most Popular

                                    </div>
                                )}

                                {/* Inner Card */}
                                <div className={`relative flex h-full
                  flex-col overflow-hidden
                  rounded-[25px] p-6 sm:p-8
                  ${plan.popular
                                        ? "bg-[#10051f]"
                                        : "bg-[#080819]"
                                    }`}>

                                    {/* Top Purple Glow */}
                                    <div className={`pointer-events-none
                    absolute -right-16 -top-20
                    h-64 w-64 rounded-full
                    blur-[85px]
                    ${plan.popular
                                            ? "bg-purple-600/50"
                                            : "bg-purple-700/15"
                                        }`}
                                    />

                                    {/* Bottom Orange Glow */}
                                    {plan.popular && (
                                        <div className="pointer-events-none
                      absolute -bottom-20 -left-20
                      h-56 w-56 rounded-full
                      bg-orange-600/40 blur-[75px]"
                                        />
                                    )}

                                    {/* Bottom Purple Glow */}
                                    <div className={`pointer-events-none
                    absolute -bottom-20 -right-20
                    h-56 w-56 rounded-full
                    blur-[75px]
                    ${plan.popular
                                            ? "bg-purple-700/40"
                                            : "bg-purple-700/15"
                                        }`}
                                    />

                                    {/* Card Header */}
                                    <div className="relative z-10
                    flex items-center gap-5">

                                        {/* Plan Icon */}
                                        <div className="flex h-16 w-16
                      shrink-0 items-center justify-center
                      rounded-2xl border border-purple-500/30
                      bg-gradient-to-br from-[#35105b]
                      via-[#1b0937] to-[#4c0879]
                      shadow-[inset_0_0_18px_rgba(168,85,247,0.2)]">

                                            <Icon
                                                size={34}
                                                strokeWidth={1.8}
                                                className="text-white"
                                                aria-hidden="true"
                                            />

                                        </div>

                                        {/* Plan Name */}
                                        <div>
                                            <p className="text-xs font-bold
                        uppercase tracking-[0.2em]
                        text-gray-300">

                                                {plan.category}

                                            </p>

                                            <h3 className="mt-1 text-2xl
                        font-extrabold tracking-tight
                        text-white xl:text-3xl">

                                                {plan.title}

                                            </h3>
                                        </div>

                                    </div>

                                    {/* Plan Description */}
                                    <p className="relative z-10 mt-4
                    min-h-[52px] text-sm leading-6
                    text-gray-300 md:text-base">

                                        {plan.description}

                                    </p>

                                    {/* Price Container */}
                                    <div className={`relative z-10 mt-5
                    flex items-center justify-between
                    gap-3 rounded-2xl px-4 py-4
                    ${plan.popular
                                            ? "bg-purple-800/30"
                                            : "bg-[#1c182e]"
                                        }`}>

                                        <span className="text-3xl
                      font-extrabold tracking-tight
                      text-white xl:text-4xl">

                                            {plan.price}

                                        </span>

                                        {/* Price Divider */}
                                        <div className="h-9 w-px
                      shrink-0 bg-purple-400/25"
                                        />

                                        {/* Payment Type */}
                                        <div className="flex items-center
                      gap-2">

                                            <Layers
                                                size={24}
                                                strokeWidth={1.8}
                                                className="shrink-0 text-gray-200"
                                                aria-hidden="true"
                                            />

                                            <span className="text-xs
                        leading-5 text-gray-200
                        xl:text-sm">

                                                One-time
                                                <br />
                                                payment

                                            </span>

                                        </div>

                                    </div>

                                    {/* Plan Features */}
                                    <ul className="relative z-10
                    mt-6 space-y-3">

                                        {plan.features.map((feature) => (
                                            <li
                                                key={feature}
                                                className="flex items-center gap-3"
                                            >

                                                {/* Check Icon */}
                                                <span className={`flex h-5 w-5
                          shrink-0 items-center
                          justify-center rounded-full
                          ${plan.popular
                                                        ? "bg-orange-500"
                                                        : "bg-purple-600"
                                                    }`}>

                                                    <Check
                                                        size={13}
                                                        strokeWidth={3}
                                                        className="text-[#080819]"
                                                        aria-hidden="true"
                                                    />

                                                </span>

                                                <span className="text-sm
                          leading-6 text-gray-100
                          xl:text-base">

                                                    {feature}

                                                </span>

                                            </li>
                                        ))}

                                    </ul>

                                    {/* Get Started Button */}
                                    <div className="relative z-10
                    mt-auto pt-8">

                                        <a
                                            href="#contact"
                                            className={`flex w-full items-center
                        justify-center gap-3
                        rounded-2xl px-5 py-3.5
                        text-base font-semibold
                        text-white transition-all
                        duration-300
                        ${plan.popular
                                                    ? `bg-gradient-to-r
                               from-purple-600
                               via-fuchsia-600
                               to-orange-500
                               hover:shadow-[0_0_25px_rgba(249,115,22,0.4)]`
                                                    : `border-2 border-purple-600
                               bg-transparent
                               hover:bg-purple-600/15
                               hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]`
                                                }`}
                                        >

                                            Get Started

                                            <ArrowRight
                                                size={21}
                                                className="transition-transform
                          duration-300
                          group-hover:translate-x-1"
                                            />

                                        </a>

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

export default Pricing;


//    <motion.div
//             ref={ref1}
//             initial={{ opacity: 0, y: 100 }}
//             animate={{ opacity: isInView1 ? 1 : 0, y: isInView1 ? 0 : 100 }}
//             transition={{ duration: 2, ease: "easeOut" }}
//             className='h-fit py-20 container'>
// </motion.div>