
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import '../App.css';
import { faArrowRight, faEnvelope, faLightbulb, faLocation, faLocationPin, faPaperPlane, faPhone, faRocket, faToolbox, faTools } from '@fortawesome/free-solid-svg-icons';
import { useEffect, useState } from 'react';
import BlurCircle from '../Components/BlurCircle';
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router';
import About from './About';
import Hero from '../Components/Hero';
import WhyChooseUs from '../Components/WhyChooseUs';
import Portfolio from '../Components/Portfolio';
import Contact from '../Components/Contact';
import BusinessHighlights from '../Components/BusinessHighlights';


const Home = () => {


    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const [openProjectForm, setOpenProjectForm] = useState(false)


    //  Reference for animating section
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
    const ref4 = useRef(null);

    const isInView4 = useInView(ref4, {
        once: true
    })
    const ref5 = useRef(null);

    const isInView5 = useInView(ref5, {
        once: true
    })


    const handleSubmit = (e) => {
        e.preventDefault();

        if (!firstName || !lastName || !phoneNumber || !email || !message) {
            console.log("Enter all values")
        } else {
            setEmail("")
            setFirstName("")
            setLastName("")
            setPhoneNumber("")
        }
    }

    const handleStartProjectForm = (e) => {
        e.preventDefault();


    }

    useEffect(() => {

        if (openProjectForm) {
            document.body.style.overflow = "hidden"
        }
        else {
            document.body.style.overflow = "auto"

        }

    }, [openProjectForm])


    return (
        <div className=" ">

            {/* Open Project Form */}
            <div className={openProjectForm ? "bg-black absolute w-full h-full top-0 z-10 bg-opacity-50" : "hidden"}>
                <div className='flex justify-center items-center  h-full container' >
                    <form onSubmit={handleStartProjectForm} className=' h-fit w-[700px] bg-white p-4 rounded-md relative max-sm:mt-80 '>
                        <button onClick={() => setOpenProjectForm(false)} className='btn-close absolute right-4 top-8'></button>
                        <p className='text-center text-[24px] font font-semibold'>Start Project Form</p>

                        <div className='flex flex-col gap-4 pt-4'>

                            <div className='flex flex-col gap-2'>
                                <label htmlFor='firstname'>Client</label>
                                <div className='flex gap-4'>
                                    <input className='form-control' placeholder='First Name' />
                                    <input className='form-control' placeholder='Last Name' />
                                </div>
                            </div>
                            <div className='flex flex-col gap-2'>
                                <label htmlFor='firstname'>Company</label>
                                <div className='flex gap-4'>
                                    <input className='form-control' placeholder='' />
                                </div>
                            </div>
                            <div className='flex flex-col gap-2'>
                                <label htmlFor='firstname'>Email Address</label>
                                <div className='flex gap-4'>
                                    <input className='form-control' placeholder='' />
                                </div>
                            </div>
                            <div className='flex flex-col gap-2'>
                                <label htmlFor='firstname'>Project Description and Goals</label>
                                <div className='flex gap-4'>
                                    <textarea className='form-control h-[150px] resize-none' placeholder='Tell us about your project' />
                                </div>
                            </div>
                            <div className='flex flex-col gap-2'>
                                <label htmlFor='firstname'>Audience</label>
                                <div className='flex gap-4'>
                                    <input className='form-control' placeholder='' />
                                </div>
                            </div>
                            <div className='flex flex-col gap-2'>
                                <label htmlFor='firstname'>Desired Features and Functionality</label>
                                <div className='flex gap-4'>
                                    <input className='form-control' placeholder='' />
                                </div>
                            </div>
                            <button className='bg-primary text-white w-full py-2 rounded-md text-[18px]'>Submit</button>
                        </div>

                    </form>
                </div>
            </div>

            {/* Open Project Form */}

            <div className='container max-xl:hidden '>
                <div className='bg-gradient-to-r from-primary-dark via-white to-primary-dark h-[1px]'></div>
            </div>

            {/* Hero Section */}
            <motion.div
                ref={ref1}
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: isInView1 ? 1 : 0, y: isInView1 ? 0 : 100 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                id='Projects' className='h-fit container pb-20 '>
                <Hero />
            </motion.div >
            {/* Hero Section */}



            {/* Business Highlights */}
            <BusinessHighlights />



            <motion.h1
                initial={{
                    opacity: 0,
                    y: 50,
                }}

                animate={{
                    opacity: 1,
                    y: 0,
                }}

                transition={{
                    duration: 0.8,
                    ease: "easeOut",
                }}

                className="text-6xl font-bold"
            >

            </motion.h1>

            {/* About Section */}
            <motion.div
                ref={ref2}
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: isInView2 ? 1 : 0, y: isInView2 ? 0 : 100 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                id='Projects' className='h-fit container pb-20 '>
                <About />
            </motion.div >
            {/* About Section */}

            <BlurCircle width={"300px"} height={"300px"} location={"left-0"} />

            {/* Why Choose Us Section */}
            <motion.div
                ref={ref3}
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: isInView3 ? 1 : 0, y: isInView3 ? 0 : 100 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                id='Projects' className='h-fit container pb-20 '>
                <WhyChooseUs />
            </motion.div >
            {/* Why Choose Us Section */}

            {/* Project Section */}

            <motion.div
                ref={ref4}
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: isInView4 ? 1 : 0, y: isInView4 ? 0 : 100 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                id='Projects' className='h-fit container pb-20 '>
                <Portfolio />
            </motion.div >

            {/* Project Section */}

            < div id='contact' className='h-fit container' >
                {/* Contact Section */}
                <motion.div
                    ref={ref5}
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: isInView5 ? 1 : 0, y: isInView5 ? 0 : 100 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    id='Projects' className='h-fit container pb-20 '>
                    <Contact />
                </motion.div >
                {/* Contact Section */}
            </div >

        </div >
    )
}

export default Home