import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import logo from '../Images/logo.png'
import { useState } from "react";
import { Menu, X, Rocket } from "lucide-react";
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: "Home", href: "/AboveLogixLLCWeb" },
        { name: "Portfolio", href: "/AboveLogixLLCWeb/portfolio" },
        { name: "Pricing", href: "/AboveLogixLLCWeb/pricing" },
        { name: "FAQ", href: "/AboveLogixLLCWeb/faq" },
        { name: "About", href: "/AboveLogixLLCWeb/about" },
    ];

    return (
        <header className="relative z-50">
            <nav className="mx-auto h-[100px] flex max-w-7xl items-center
        justify-between px-2">

                {/* Logo */}
                <Link href="/AboveLogixLLCWeb" className="flex items-center gap-2">
                    <img
                        src={logo}
                        alt="Above LogiX"
                        className="w-8 object-contain md:w-10"
                    />
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 lg:flex justify-center">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            to={link.href}
                            className="text-sm font-medium text-white
                transition-colors hover:text-orange-400"
                        >
                            {link.name}
                        </Link>
                    ))}

                    <Link
                        to="#contact"
                        className="flex items-center gap-2 rounded-full
              bg-gradient-to-r from-orange-500 to-purple-600
              px-6 py-3 font-semibold text-white
              transition-all hover:shadow-[0_0_25px_#9333ea66]"
                    >
                        <Rocket size={18} />
                        Start Project
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={isOpen}
                    className="text-white lg:hidden"
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </nav>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="absolute h-[100vh] left-0 right-0  top-full
          flex flex-col gap-5 border-b border-purple-500/30
          bg-[#08051c] p-6 lg:hidden">

                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="text-white hover:text-orange-400 text-center "
                        >
                            {link.name}
                        </a>
                    ))}

                    <a
                        href="#contact"
                        onClick={() => setIsOpen(false)}
                        className="rounded-full bg-gradient-to-r
              from-purple-600 to-orange-500 py-3 mt-10
              text-center font-semibold text-white"
                    >
                        Start Project
                    </a>
                </div>
            )}

            {/* Navbar Divider */}
            <div className="mx-auto h-px max-w-7xl
        bg-gradient-to-r from-transparent
        via-purple-500/60 to-transparent"
            />
        </header>
    );
};

export default Navbar;