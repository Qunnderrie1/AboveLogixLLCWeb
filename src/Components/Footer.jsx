import React from 'react'
import { Link } from 'react-router'
import { faArrowRight, faEnvelope, faLightbulb, faLocation, faLocationPin, faPaperPlane, faPhone, faRocket, faToolbox, faTools } from '@fortawesome/free-solid-svg-icons';
import { faFacebookF, faInstagram, faInstagramSquare, faSquareYoutube, faTiktok, faYoutube, faYoutubeSquare } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


import {
    Rocket,
    ArrowUpRight,
    Mail,
    MapPin,
    Globe,
} from "lucide-react";


const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
];

// const services = [
//     "Web Development",
//     "Mobile App Development",
//     "Custom Software",
//     "Cloud Solutions",
//     "Software Integration",
// ];

const Footer = () => {
    return (
        <footer className="relative w-full  px-6 pt-16">

            <div className="mx-auto max-w-7xl">

                {/* Call To Action */}
                <div className="relative overflow-hidden
          rounded-3xl border border-purple-500/40
          bg-gradient-to-br from-purple-950/40
          via-transparent to-orange-950/20
          px-8 py-12 md:px-12">

                    {/* Glow Effect */}
                    <div className="pointer-events-none absolute
            -right-20 -top-20 h-64 w-64 rounded-full
            bg-purple-600/20 blur-[100px]"
                    />

                    <div className="relative flex flex-col
            items-center justify-between gap-8
            text-center lg:flex-row lg:text-left">

                        <div>
                            <h2 className="text-3xl font-bold
                text-white md:text-4xl">

                                Have an idea?{" "}

                                <span className="bg-gradient-to-r
                  from-purple-500 to-orange-500
                  bg-clip-text text-transparent">
                                    Let's build it.
                                </span>

                            </h2>

                            <p className="mt-4 text-gray-400">
                                Turn your vision into powerful digital
                                solutions.
                            </p>
                        </div>

                        <a
                            href="#contact"
                            className="group inline-flex shrink-0
                items-center justify-center gap-3
                rounded-full bg-gradient-to-r
                from-purple-600 to-orange-500
                px-8 py-4 font-semibold text-white
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-[0_0_30px_#9333ea66]"
                        >
                            <Rocket size={20} />
                            Start Your Project

                            <ArrowUpRight
                                size={18}
                                className="transition-transform
                  group-hover:-translate-y-1
                  group-hover:translate-x-1"
                            />
                        </a>

                    </div>
                </div>

                {/* Main Footer */}
                <div className="grid grid-cols-1 gap-12
          py-16 sm:grid-cols-2 lg:grid-cols-5">

                    {/* Company Information */}
                    <div className="lg:col-span-2">

                        <a href="#home">

                        </a>

                        <p className="mt-6 max-w-sm text-sm
              leading-7 text-gray-400">

                            Building innovative, scalable software
                            solutions that empower businesses to
                            thrive in a digital world.

                        </p>

                        {/* Social Media */}

                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-3 text-lg
              font-semibold text-white">
                            Quick Links
                        </h3>

                        <div className="mb-6 h-0.5 w-10
              bg-gradient-to-r from-purple-500
              to-orange-500"
                        />

                        <ul className="space-y-4">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-gray-400
                      transition-colors
                      hover:text-orange-400"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    {/* <div>
                        <h3 className="mb-3 text-lg
              font-semibold text-white">
                            Our Services
                        </h3>

                        <div className="mb-6 h-0.5 w-10
              bg-gradient-to-r from-purple-500
              to-orange-500"
                        />

                        <ul className="space-y-4">
                            {services.map((service) => (
                                <li key={service}>
                                    <a
                                        href="#services"
                                        className="text-sm text-gray-400
                      transition-colors
                      hover:text-orange-400"
                                    >
                                        {service}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div> */}

                    {/* Contact Information */}
                    <div>
                        <h3 className="mb-3 text-lg
              font-semibold text-white">
                            Get In Touch
                        </h3>

                        <div className="mb-6 h-0.5 w-10
              bg-gradient-to-r from-purple-500
              to-orange-500"
                        />

                        <div className="space-y-5">

                            <a
                                href="#contact"
                                className="flex items-center gap-3
                  text-sm text-gray-400
                  hover:text-orange-400"
                            >
                                <Mail
                                    size={19}
                                    className="shrink-0 text-orange-500"
                                />
                                Contact our team
                            </a>

                            <div className="flex items-center gap-3
                text-sm text-gray-400">

                                <MapPin
                                    size={19}
                                    className="shrink-0 text-orange-500"
                                />

                                Columbus, Georgia
                            </div>

                            <div className="flex items-center gap-3
                text-sm text-gray-400">

                                <Globe
                                    size={19}
                                    className="shrink-0 text-orange-500"
                                />

                                Available for remote projects
                            </div>

                        </div>
                    </div>

                </div>

                {/* Gradient Divider */}
                <div className="h-px w-full bg-gradient-to-r
          from-transparent via-purple-500/50
          to-transparent"
                />

                {/* Bottom Footer */}
                <div className="flex flex-col items-center
          justify-between gap-5 py-7
          text-center lg:flex-row">

                    <p className="text-xs text-gray-500">
                        &copy; {new Date().getFullYear()} Above LogiX.
                        All rights reserved.
                    </p>

                    <div className="flex items-center gap-6">

                        <a
                            href="/privacy-policy"
                            className="text-xs text-gray-400
                transition-colors hover:text-orange-400"
                        >
                            Privacy Policy
                        </a>

                        <a
                            href="/terms-of-service"
                            className="text-xs text-gray-400
                transition-colors hover:text-orange-400"
                        >
                            Terms of Service
                        </a>

                    </div>

                    <p className="text-xs font-medium text-purple-400">
                        Engineered for innovation. Built for growth.
                    </p>

                </div>

            </div>
        </footer>
    );
};

export default Footer;
