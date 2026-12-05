
import {
    CodeXml,
    ShieldCheck,
    Zap,
    TrendingUp,
    Crown,
    Layers,
} from "lucide-react";

const features = [
    {
        id: 1,
        icon: CodeXml,
        title: "Clean & Professional",
        description:
            "Designed to reflect high-quality solutions that grow your business.",
    },
    {
        id: 2,
        icon: ShieldCheck,
        title: "Trust-Focused",
        description:
            "Built on transparency, quality, and results you can count on.",
    },
    {
        id: 3,
        icon: Zap,
        title: "Straight to the Point",
        description:
            "No shortcuts, no confusion, just results.",
    },
    {
        id: 4,
        icon: TrendingUp,
        title: "Growth-Focused",
        description:
            "We build digital solutions designed to scale with your vision.",
    },
    {
        id: 5,
        icon: Crown,
        title: "Premium Quality",
        description:
            "Where strategy, design, and development come together to create real impact.",
    },
    {
        id: 6,
        icon: Layers,
        title: "Smart & Modern",
        description:
            "Focused on performance, security, and innovation — built for the future.",
    },
];

const WhyChooseUs = () => {
    return (
        <section
            id="why-choose-us"
            className="relative w-full px-6 py-20 md:py-28"
        >
            <div className="mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mx-auto max-w-4xl text-center">

                    <div className="inline-flex rounded-full
            bg-gradient-to-r from-purple-600
            to-orange-500 p-px">

                        <span className="rounded-full bg-[#050319]
              px-6 py-2 text-xs font-semibold
              uppercase tracking-[0.3em] text-white">

                            Why Choose Us?

                        </span>
                    </div>

                    <h2 className="mt-6 text-3xl font-bold
            tracking-tight text-white sm:text-4xl
            md:text-5xl lg:text-6xl">

                        What Makes Us{" "}

                        <span className="bg-gradient-to-r
              from-orange-400 via-orange-500
              to-purple-600 bg-clip-text
              text-transparent">

                            Different

                        </span>
                    </h2>

                    {/* Gradient Divider */}
                    <div className="mx-auto mt-6 h-1 w-32
            rounded-full bg-gradient-to-r
            from-purple-600 to-orange-500"
                    />

                    {/* Description */}
                    <p className="mx-auto mt-6 max-w-3xl
            text-base leading-8 text-gray-400
            md:text-lg">

                        More than just development — we deliver
                        reliable, scalable, and business-focused
                        solutions that create real impact.

                    </p>

                </div>

                {/* Feature Cards */}
                <div className="mt-14 grid grid-cols-1
          gap-6 md:grid-cols-2 lg:grid-cols-3">

                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        const isEven = index % 2 === 0;

                        return (
                            <article
                                key={feature.id}
                                className={`group relative rounded-2xl
                  bg-gradient-to-br p-[1.5px]
                  transition-all duration-300
                  hover:-translate-y-2
                  ${isEven
                                        ? "from-purple-600 via-orange-500 to-purple-800 hover:shadow-[0_0_30px_rgba(249,115,22,0.25)]"
                                        : "from-purple-600 via-purple-900 to-fuchsia-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]"
                                    }`}
                            >

                                {/* Card Content */}
                                <div className="relative flex h-full
                  items-start gap-5 overflow-hidden
                  rounded-2xl bg-[#0c071b]
                  p-6 lg:p-7">

                                    {/* Inner Glow */}
                                    <div
                                        className={`pointer-events-none
                      absolute -right-12 -top-12
                      h-32 w-32 rounded-full
                      opacity-20 blur-[60px]
                      transition-opacity duration-300
                      group-hover:opacity-40
                      ${isEven
                                                ? "bg-orange-500"
                                                : "bg-purple-600"
                                            }`}
                                    />

                                    {/* Feature Icon */}
                                    <div className="relative flex h-16 w-16
                    shrink-0 items-center justify-center
                    rounded-2xl border border-purple-500/30
                    bg-gradient-to-br from-purple-900/60
                    to-purple-950/20
                    transition-transform duration-300
                    group-hover:scale-110">

                                        <Icon
                                            size={32}
                                            strokeWidth={1.8}
                                            aria-hidden="true"
                                            className={
                                                isEven
                                                    ? "text-purple-400"
                                                    : "text-orange-400"
                                            }
                                        />

                                    </div>

                                    {/* Feature Text */}
                                    <div className="relative min-w-0">

                                        <h3 className="text-lg font-bold
                      text-white transition-colors
                      duration-300
                      group-hover:text-orange-400
                      xl:text-xl">

                                            {feature.title}

                                        </h3>

                                        <p className="mt-3 text-sm
                      leading-7 text-gray-400">

                                            {feature.description}

                                        </p>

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

export default WhyChooseUs;
