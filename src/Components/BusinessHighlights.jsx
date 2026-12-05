import { CodeXml, Users, Rocket, Zap } from "lucide-react";

const highlights = [
    {
        icon: CodeXml,
        title: "Custom",
        description: "Software Solutions",
        color: "text-purple-500",
    },
    {
        icon: Users,
        title: "Client-Focused",
        description: "Development Approach",
        color: "text-orange-500",
    },
    {
        icon: Rocket,
        title: "Scalable",
        description: "& Reliable Solutions",
        color: "text-purple-500",
    },
    {
        icon: Zap,
        title: "Business",
        description: "Growth Focused",
        color: "text-orange-500",
    },
];

const BusinessHighlights = () => {
    return (
        <section className="px-6">

            <div className="mx-auto h-px max-w-7xl
        bg-gradient-to-r from-transparent
        via-purple-500/60 to-transparent"
            />

            <div className="mx-auto grid max-w-7xl
        grid-cols-1 gap-8 py-10 sm:grid-cols-2
        lg:grid-cols-4 lg:divide-x
        lg:divide-purple-500/30">

                {highlights.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.title}
                            className="flex items-center
                justify-center gap-4 px-4"
                        >
                            <Icon
                                size={42}
                                strokeWidth={1.7}
                                className={item.color}
                            />

                            <div>
                                <h3 className="text-xl font-bold text-white">
                                    {item.title}
                                </h3>

                                <p className="text-sm text-gray-400">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default BusinessHighlights;