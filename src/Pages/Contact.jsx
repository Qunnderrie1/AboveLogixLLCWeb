
import { useState } from "react";
import {
    User,
    Mail,
    Phone,
    MapPin,
    MessageSquare,
    Send,
    LoaderCircle,
} from "lucide-react";


const inputStyle = `
  w-full rounded-xl border border-purple-500/25
  bg-white/[0.04] py-4 pl-12 pr-4
  text-sm text-white placeholder:text-gray-400
  outline-none transition-all duration-300
  focus:border-purple-500
  focus:ring-2 focus:ring-purple-500/20
`;

const Contact = () => {
    const [status, setStatus] = useState("");
    const [isSending, setIsSending] = useState(false);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        phoneNumber: "",
        email: "",
        message: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log(formData)
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error("Unable to send message.");
            }

            setStatus("Your message was sent successfully!");
            setFormData({
                firstName: "",
                lastName: "",
                phoneNumber: "",
                email: "",
                message: ""
            });
        } catch (error) {
            setStatus("Unable to send your message. Please try again.");
        } finally {
            setIsSending(false);
        }

        setIsSending(true);
        setStatus("");

    };

    return (
        <section
            id="contact"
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

                            Stay In Touch

                        </span>
                    </div>

                    <h2 className="mt-6 text-3xl font-bold
            tracking-tight text-white sm:text-4xl
            md:text-5xl lg:text-6xl">

                        Let's Bring Your{" "}

                        <span className="bg-gradient-to-r
              from-orange-400 via-orange-500
              to-purple-600 bg-clip-text
              text-transparent">

                            Vision To Life

                        </span>
                    </h2>

                    {/* Gradient Divider */}
                    <div className="mx-auto mt-6 h-1 w-28
            rounded-full bg-gradient-to-r
            from-purple-600 to-orange-500"
                    />

                    <p className="mt-6 text-base leading-8
            text-gray-400 md:text-lg">

                        Have a project in mind? Reach out to us
                        and let's build something great together.

                    </p>

                </div>

                {/* Contact Layout */}
                <div className="mt-14 grid grid-cols-1
          gap-6 lg:grid-cols-3">

                    {/* Left Contact Information Card */}
                    <div className="rounded-3xl bg-gradient-to-br
            from-purple-600 via-purple-900
            to-orange-500 p-px">

                        <div className="relative h-full overflow-hidden
              rounded-3xl bg-[#0c071b] p-8 lg:p-10">

                            {/* Purple Glow */}
                            <div className="pointer-events-none absolute
                -right-16 -top-16 h-48 w-48
                rounded-full bg-purple-600/25
                blur-[80px]"
                            />

                            {/* Orange Glow */}
                            <div className="pointer-events-none absolute
                -bottom-16 -left-16 h-48 w-48
                rounded-full bg-orange-500/20
                blur-[80px]"
                            />

                            <div className="relative z-10">

                                {/* Company Logo */}
                                <h3 className="text-3xl font-bold
                  leading-tight text-white md:text-4xl">

                                    Let's Work Together

                                </h3>

                                <p className="mt-5 text-sm
                  leading-7 text-gray-400">

                                    Tell us about your idea, your goals,
                                    and what you want to build.
                                    We're ready to help bring your
                                    vision to life.

                                </p>

                                {/* Contact Details */}
                                <div className="mt-10 space-y-7">

                                    {/* Email */}
                                    <div className="flex items-center gap-4">

                                        <div className="flex h-14 w-14
                      shrink-0 items-center justify-center
                      rounded-xl border border-orange-500/20
                      bg-gradient-to-br from-orange-500/10
                      to-purple-500/10">

                                            <Mail
                                                size={24}
                                                className="text-orange-400"
                                            />

                                        </div>

                                        <div className="min-w-0">
                                            <h4 className="font-semibold text-white">
                                                Email Us
                                            </h4>

                                            <a
                                                href="mailto:hello@abovelogix.com"
                                                className="mt-1 block break-all
                          text-sm text-gray-400
                          hover:text-orange-400"
                                            >
                                                AboveLogiX1@gmail.com
                                            </a>
                                        </div>
                                    </div>

                                    {/* Phone */}
                                    <div className="flex items-center gap-4">

                                        <div className="flex h-14 w-14
                      shrink-0 items-center justify-center
                      rounded-xl border border-orange-500/20
                      bg-gradient-to-br from-orange-500/10
                      to-purple-500/10">

                                            <Phone
                                                size={24}
                                                className="text-orange-400"
                                            />

                                        </div>

                                        <div>
                                            <h4 className="font-semibold text-white">
                                                Call Us
                                            </h4>

                                            <a
                                                href="tel:+17065550123"
                                                className="mt-1 block text-sm
                          text-gray-400 hover:text-orange-400"
                                            >
                                                +1 (470) 939-2028
                                            </a>
                                        </div>
                                    </div>

                                    {/* Location */}
                                    <div className="flex items-center gap-4">

                                        <div className="flex h-14 w-14
                      shrink-0 items-center justify-center
                      rounded-xl border border-purple-500/20
                      bg-purple-500/10">

                                            <MapPin
                                                size={24}
                                                className="text-purple-400"
                                            />

                                        </div>

                                        <div>
                                            <h4 className="font-semibold text-white">
                                                Our Location
                                            </h4>

                                            <p className="mt-1 text-sm text-gray-400">
                                                Columbus, Georgia
                                            </p>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Contact Form */}
                    <div className="rounded-3xl bg-gradient-to-br
            from-purple-600 via-fuchsia-700
            to-orange-500 p-px lg:col-span-2
            shadow-[0_0_35px_rgba(147,51,234,0.12)]">

                        <div className="relative h-full overflow-hidden
              rounded-3xl bg-[#0c071b] p-6 md:p-10">

                            {/* Form Glow */}
                            <div className="pointer-events-none absolute
                -right-20 -top-20 h-56 w-56
                rounded-full bg-orange-500/15
                blur-[100px]"
                            />

                            <form
                                onSubmit={handleSubmit}
                                className="relative z-10 space-y-5"
                            >

                                {/* First and Last Name */}
                                <div className="grid grid-cols-1
                  gap-5 sm:grid-cols-2">

                                    <div className="relative">

                                        <User
                                            size={20}
                                            aria-hidden="true"
                                            className="pointer-events-none
                        absolute left-4 top-1/2
                        -translate-y-1/2 text-purple-400"
                                        />

                                        <input
                                            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                            value={formData.firstName}
                                            type="text"
                                            name="firstName"
                                            placeholder="First Name"
                                            aria-label="First Name"
                                            autoComplete="given-name"
                                            required
                                            className={inputStyle}
                                        />

                                    </div>

                                    <div className="relative">

                                        <User
                                            size={20}
                                            aria-hidden="true"
                                            className="pointer-events-none
                        absolute left-4 top-1/2
                        -translate-y-1/2 text-red-400"
                                        />

                                        <input
                                            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                            value={formData.lastName}
                                            type="text"
                                            name="lastName"
                                            placeholder="Last Name"
                                            aria-label="Last Name"
                                            autoComplete="family-name"
                                            required
                                            className={inputStyle}
                                        />

                                    </div>

                                </div>

                                {/* Email Address */}
                                <div className="relative">

                                    <Mail
                                        size={20}
                                        aria-hidden="true"
                                        className="pointer-events-none
                      absolute left-4 top-1/2
                      -translate-y-1/2 text-purple-400"
                                    />

                                    <input
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        value={formData.email}
                                        type="email"
                                        name="email"
                                        placeholder="Email Address"
                                        aria-label="Email Address"
                                        autoComplete="email"
                                        required
                                        className={inputStyle}
                                    />

                                </div>

                                {/* Phone Number */}
                                <div className="relative">

                                    <Phone
                                        size={20}
                                        aria-hidden="true"
                                        className="pointer-events-none
                      absolute left-4 top-1/2
                      -translate-y-1/2 text-purple-400"
                                    />

                                    <input
                                        onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                                        value={formData.phoneNumber}
                                        type="tel"
                                        name="phone"
                                        placeholder="Phone Number (Optional)"
                                        aria-label="Phone Number"
                                        autoComplete="tel"
                                        className={inputStyle}
                                    />

                                </div>

                                {/* Message */}
                                <div className="relative">

                                    <MessageSquare
                                        size={20}
                                        aria-hidden="true"
                                        className="pointer-events-none
                      absolute left-4 top-4
                      text-purple-400"
                                    />

                                    <textarea
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        value={formData.message}
                                        name="message"
                                        rows={7}
                                        placeholder="How can we help you?"
                                        aria-label="Project Message"
                                        required
                                        maxLength={5000}
                                        className={`${inputStyle}
                      min-h-40 resize-y`}
                                    />

                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={isSending}
                                    className="group flex w-full
                    items-center justify-center gap-3
                    rounded-full bg-gradient-to-r
                    from-purple-600 via-fuchsia-600
                    to-orange-500 px-8 py-4
                    font-semibold text-white
                    transition-all duration-300
                    hover:shadow-[0_0_30px_rgba(147,51,234,0.4)]
                    disabled:cursor-not-allowed
                    disabled:opacity-60"
                                >

                                    {isSending ? (
                                        <>
                                            <LoaderCircle
                                                size={22}
                                                className="animate-spin"
                                            />
                                            Sending Message...
                                        </>
                                    ) : (
                                        <>
                                            Send Message

                                            <Send
                                                size={21}
                                                className="transition-transform
                          duration-300
                          group-hover:translate-x-1"
                                            />
                                        </>
                                    )}

                                </button>

                                {/* Submission Status */}
                                {status && (
                                    <p
                                        role="status"
                                        className="text-center text-sm
                      text-gray-300"
                                    >
                                        {status}
                                    </p>
                                )}

                            </form>
                        </div>
                    </div>

                </div>

                {/* Bottom Section Divider */}
                <div className="mt-20 h-px w-full
          bg-gradient-to-r from-transparent
          via-purple-500/50 to-transparent"
                />

            </div>
        </section>
    );
};

export default Contact;
