
import {
    Laptop,
    Smartphone,
    Cloud,
    Layers,
    Rocket,
    CirclePlay,
} from "lucide-react";

import mobileMockup from "../Images/mockup-1.png";

const services = [
    {
        icon: Laptop,
        title: "Web Development",
        color: "text-purple-500",
    },
    {
        icon: Smartphone,
        title: "Mobile Apps",
        color: "text-orange-500",
    },
    {
        icon: Cloud,
        title: "Cloud Solutions",
        color: "text-purple-500",
    },
    {
        icon: Layers,
        title: "Custom Software",
        color: "text-orange-500",
    },
];



const Hero = () => {
    return (
        <section
            id="home"
            className="relative overflow-hidden px-6 py-16 lg:py-24"
        >
            <div className="relative z-10 mx-auto grid max-w-7xl
        items-center gap-16 lg:grid-cols-2">

                {/* Left Content */}
                <div className="text-center lg:text-left">

                    {/* Small Heading */}
                    <div className="inline-flex rounded-full
            bg-gradient-to-r from-purple-600
            to-orange-500 p-px">

                        <span className="rounded-full bg-[#08051c]
              px-5 py-2 text-[10px] font-semibold
              uppercase tracking-[0.25em] text-white
              sm:text-xs">

                            Software Development Company

                        </span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="mt-6 text-4xl font-bold
            leading-[1.15] tracking-tight text-white
            sm:text-5xl lg:text-6xl">

                        Building{" "}

                        <span className="bg-gradient-to-r
              from-purple-500 to-purple-700
              bg-clip-text text-transparent">
                            High-Quality,
                        </span>

                        {" "}Modern Websites That Grow Your{" "}

                        <span className="bg-gradient-to-r
              from-orange-400 to-orange-600
              bg-clip-text text-transparent">
                            Business.
                        </span>

                    </h1>

                    {/* Description */}
                    <p className="mt-6 max-w-2xl text-base
            leading-relaxed text-gray-300
            sm:text-lg">

                        Above LogiX helps entrepreneurs and small
                        businesses bring their ideas to life with
                        modern, scalable, and reliable software
                        solutions.

                    </p>

                    {/* Services */}
                    <div className="mt-9 grid grid-cols-2
            gap-y-6 sm:grid-cols-4 sm:divide-x
            sm:divide-purple-500/30">

                        {services.map((service) => {
                            const Icon = service.icon;

                            return (
                                <div
                                    key={service.title}
                                    className="group flex flex-col
                    items-center gap-3 px-2"
                                >
                                    <Icon
                                        size={36}
                                        strokeWidth={1.7}
                                        aria-hidden="true"
                                        className={`${service.color}
                      transition-transform duration-300
                      group-hover:-translate-y-1`}
                                    />

                                    <span className="text-xs font-medium
                    text-gray-200 sm:text-sm">

                                        {service.title}

                                    </span>
                                </div>
                            );
                        })}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-10 flex flex-col
            justify-center gap-4 sm:flex-row
            lg:justify-start">

                        <a
                            href="#contact"
                            className="group inline-flex items-center
                justify-center gap-3 rounded-full
                bg-gradient-to-r from-purple-600
                via-fuchsia-600 to-orange-500
                px-8 py-4 font-semibold text-white
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-[0_0_30px_#9333ea66]"
                        >
                            <Rocket
                                size={22}
                                className="transition-transform
                  group-hover:-translate-y-1"
                            />
                            Start Project
                        </a>

                        <a
                            href="#portfolio"
                            className="inline-flex items-center
                justify-center gap-3 rounded-full
                border border-gray-400 px-8 py-4
                font-semibold text-white
                transition-all duration-300
                hover:border-purple-500
                hover:bg-purple-500/10"
                        >
                            <CirclePlay size={22} />
                            View Portfolio
                        </a>

                    </div>

                </div>

                {/* Right Content */}
                <div className="relative flex min-w-0
          items-center justify-center">

                    {/* Purple Glow */}
                    <div className="pointer-events-none absolute
            left-1/4 top-1/4 h-64 w-64 rounded-full
            bg-purple-700/25 blur-[100px]"
                    />

                    {/* Orange Glow */}
                    <div className="pointer-events-none absolute
            bottom-0 right-0 h-48 w-48 rounded-full
            bg-orange-500/20 blur-[90px]"
                    />

                    {/* Mobile App Image */}
                    <img
                        src={mobileMockup}
                        alt="Mobile application dashboard and login screen"
                        className="relative z-10 w-full max-w-[550px]
              object-contain
              drop-shadow-[0_20px_40px_rgba(147,51,234,0.3)]
              transition-transform duration-500
              hover:scale-105"
                    />

                </div>
            </div>
        </section>
    );
};

export default Hero;
