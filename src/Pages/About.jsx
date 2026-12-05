import { Lightbulb, Laptop, Rocket } from "lucide-react";

const steps = [
    {
        id: 1,
        icon: Lightbulb,
        title: "Tell Us Your Vision",
        description:
            "Share your ideas, goals, and business challenges. We listen, research, and develop a strategy tailored to your vision.",
    },
    {
        id: 2,
        icon: Laptop,
        title: "We Design & Develop",
        description:
            "We transform your ideas into modern, secure, and scalable software with intuitive design and powerful functionality.",
    },
    {
        id: 3,
        icon: Rocket,
        title: "Launch & Grow",
        description:
            "We test, deploy, and optimize your application, helping your business grow and adapt to evolving digital demands.",
    },
];

const About = () => {
    return (
        <section
            id="about"
            className="w-full px-6 py-20 md:py-28"
        >
            <div className="mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mx-auto max-w-4xl text-center">

                    <span className="inline-block rounded-full border
            border-purple-500/60 px-6 py-2 text-xs
            font-semibold uppercase tracking-[0.3em]
            text-purple-400">
                        About Us
                    </span>

                    <h2 className="mt-6 text-3xl font-bold
            tracking-tight text-white sm:text-4xl
            md:text-5xl lg:text-6xl">

                        We Build{" "}

                        <span className="bg-gradient-to-r
              from-orange-400 via-orange-500
              to-purple-500 bg-clip-text text-transparent">
                            Digital Solutions
                        </span>

                    </h2>

                    {/* Heading Divider */}
                    <div className="mx-auto mt-5 h-1 w-28
            rounded-full bg-gradient-to-r
            from-orange-500 to-purple-600">
                    </div>

                    {/* Company Description */}
                    <p className="mx-auto mt-8 max-w-3xl
            text-base leading-relaxed text-gray-300
            md:text-lg md:leading-8">

                        Above LogiX is a software development company
                        specializing in modern, high-performance web
                        and mobile applications tailored to your
                        business needs. We combine innovative technology,
                        intuitive design, and scalable architecture
                        to streamline operations and drive business growth.

                    </p>
                </div>

                {/* Development Process Cards */}
                <div className="mt-16 grid grid-cols-1
          gap-6 md:grid-cols-3 lg:gap-8">

                    {steps.map((step) => {
                        const Icon = step.icon;

                        return (
                            <article
                                key={step.id}
                                className="group relative rounded-2xl
                  bg-gradient-to-br from-purple-600/80
                  via-purple-900/40 to-orange-500/80
                  p-px transition-all duration-300
                  hover:-translate-y-2
                  hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]"
                            >

                                <div className="flex h-full flex-col
                  items-center rounded-2xl
                  bg-[#0c071b] px-6 py-10
                  text-center lg:px-8">

                                    {/* Icon */}
                                    <div className="mb-6 flex h-20 w-20
                    items-center justify-center rounded-2xl
                    border border-purple-500/20
                    bg-purple-500/10
                    transition-all duration-300
                    group-hover:border-orange-500/50
                    group-hover:bg-orange-500/10">

                                        <Icon
                                            size={38}
                                            strokeWidth={1.7}
                                            aria-hidden="true"
                                            className="text-orange-400
                        transition-transform duration-300
                        group-hover:scale-110"
                                        />

                                    </div>

                                    {/* Card Title */}
                                    <h3 className="text-xl font-bold
                    text-white lg:text-2xl">
                                        {step.title}
                                    </h3>

                                    {/* Card Divider */}
                                    <div className="my-5 h-1 w-12
                    rounded-full bg-gradient-to-r
                    from-orange-500 to-purple-500">
                                    </div>

                                    {/* Card Description */}
                                    <p className="text-sm leading-7
                    text-gray-400 md:text-base">
                                        {step.description}
                                    </p>

                                </div>
                            </article>
                        );
                    })}

                </div>
            </div>
        </section>
    );
};

export default About;
