import { faCheckCircle } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useInView } from 'framer-motion';
import React, { useRef } from 'react'
import { motion } from 'framer-motion';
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
        <motion.div
            ref={ref1}
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: isInView1 ? 1 : 0, y: isInView1 ? 0 : 100 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className='h-fit py-20 container'>
            <div>
                <div className='text-center'>
                    <p className='text-white text-[20px] font-normal'>Pricing Plans</p>
                    <p className='text-white text-[34px] font-semibold'>Simple, Transparent <span className='text-primary'>Pricing</span></p>
                </div>

                <div className='pt-20 flex gap-20  w-full justify-center items-center max-md:flex-col '>

                    {/* Basic Price Card */}
                    <div
                        className='w-fit bg-primaryCardColor bg-gradient-to-r from-primary  to-secondary  rounded-lg p-[1.5px] relative flex flex-col justify-between  '>
                        <div className='flex flex-col h-[600px] justify-between gap-2 rounded-[calc(1rem-1px)] bg-gray-900 p-6 text-white'>
                            <div className='flex flex-col gap-1'>
                                <p className='text-primary font-semibold'>Basic</p>
                                <p className='text-[24px] font-semibold text-white'>Standard</p>
                                <p className='text-white opacity-65 text-[14px]'>Perfect for small businesses and personal projects</p>
                            </div>

                            <div>
                                <p className='text-[38px] text-white font-semibold'>$499</p>
                                <p className='text-white opacity-65'>One-time payment</p>
                            </div>

                            <div className='flex flex-col gap-2'>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>1 - 5 Pages Website</p>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>Responsive Design</p>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>Basic SEO Setup</p>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>Contact Form</p>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>1 Revision</p>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>7 Days Support</p>
                                </div>

                            </div>
                            <div className='self-center '>
                                <button className='text-white '>Get Started</button>
                            </div>
                        </div>


                    </div>
                    {/* Basic Price Card */}

                    {/* <div class="rounded-2xl bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 p-1">

                        <div class="flex h-full w-full items-center justify-center rounded-[calc(1rem-1px)] bg-gray-900 p-6 text-white">
                            Gradient Border Content
                        </div>
                    </div> */}

                    <div className='w-fit bg-primaryCardColor bg-gradient-to-r from-primary  to-secondary xl:scale-110 z-10  rounded-lg p-[1.5px] relative flex flex-col justify-between '>
                        <div className='flex flex-col h-[550px]   justify-between rounded-[calc(1rem-1px)] bg-gray-900 p-6 text-white'>
                            <div className='flex flex-col gap-1'>
                                <p className='text-primary font-semibold'>Standard</p>
                                <p className='text-[24px] font-semibold text-white'>Business</p>
                                <p className='text-white opacity-65 text-[14px]'>Ideal for growing businesses and professional websites</p>
                            </div>

                            <div>
                                <p className='text-[38px] text-white font-semibold'>$999</p>
                                <p className='text-white opacity-65'>One-time payment</p>
                            </div>

                            <div className='flex flex-col gap-2'>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>Up to 10 Pages</p>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>Responsive Design</p>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>Advance SEO Setup</p>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>Contact Form</p>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>Speed Optimization</p>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>2 Revisions</p>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>Priority Supprot</p>
                                </div>

                            </div>
                            <div className='self-center '>
                                <button className='text-white '>Get Started</button>
                            </div>
                        </div>


                    </div>


                    <div className='w-fit bg-primaryCardColor bg-gradient-to-r from-primary  to-secondary  rounded-lg p-[1.5px] relative flex flex-col justify-between  '>
                        <div className='flex flex-col h-[600px]   justify-between gap-4 rounded-[calc(1rem-1px)] bg-gray-900 p-6 text-white'>
                            <div className='flex flex-col gap-1'>
                                <p className='text-primary font-semibold'>Premium</p>
                                <p className='text-[24px] font-semibold text-white'>Enterprise</p>
                                <p className='text-white opacity-65 text-[14px]'>For advanced wesbites and custom functionality</p>
                            </div>

                            <div>
                                <p className='text-[38px] text-white font-semibold'>$1,999+</p>
                                <p className='text-white opacity-65'>One-time payment</p>
                            </div>

                            <div className='flex flex-col gap-2'>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>Unlimited Pages</p>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>Responsive Design</p>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>Advanced SEO Setup</p>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>Custom features Form</p>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>Speed Optimization</p>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>3 Revisions</p>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>Priority Supprot</p>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <FontAwesomeIcon icon={faCheckCircle} className='text-primary' />
                                    <p className='text-white opacity-65'>Post Launch Support</p>
                                </div>

                            </div>
                            <div className='self-center  '>
                                <button className='text-white '>Get Started</button>
                            </div>
                        </div>


                    </div>

                </div>


            </div>
        </motion.div>
    )
}

export default Pricing