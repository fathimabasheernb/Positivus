import React, { useState } from "react";

const services = [
  { title: "Search Engine Optimization", tag: "SEO", image: "/assets/seo.png", green: false },
  { title: "Pay-per-click advertising", tag: "PPC", image: "/assets/ppc.png", green: true },
  { title: "Social Media Marketing", tag: "Social Media", image: "/assets/social.png", green: false },
  { title: "Email Marketing", tag: "Email", image: "/assets/email.png", green: false },
  { title: "Content Creation", tag: "Content", image: "/assets/content.png", green: true },
  { title: "Analytics and Tracking", tag: "Analytics", image: "/assets/analytics.png", green: false },
];

const processes = [
  {
    title: "Consultation",
    description:
      "We begin by understanding your business, goals, target audience and challenges. This helps us create a strategy that fits your needs.",
  },
  {
    title: "Research and Strategy Development",
    description:
      "Our team researches your market, competitors and audience to develop an effective digital marketing strategy.",
  },
  {
    title: "Implementation",
    description:
      "We put the strategy into action using the right digital marketing tools and techniques.",
  },
  {
    title: "Monitoring and Optimization",
    description:
      "We monitor campaign performance and make improvements to achieve better results.",
  },
  {
    title: "Reporting and Communication",
    description:
      "We provide regular reports and updates so you can understand your campaign performance.",
  },
  {
    title: "Continual Improvement",
    description:
      "We continuously improve our strategies to help your business grow.",
  },
];

const team = [
  { name: "John Smith", role: "CEO and Founder", image: "/assets/team1.png" },
  { name: "Jane Doe", role: "Director of Operations", image: "/assets/team2.png" },
  { name: "Michael Brown", role: "Senior SEO Specialist", image: "/assets/team3.png" },
  { name: "Emily Johnson", role: "PPC Manager", image: "/assets/team4.png" },
  { name: "Brian Williams", role: "Social Media Specialist", image: "/assets/team5.png" },
  { name: "Sarah Kim", role: "Content Creator", image: "/assets/team6.png" },
];

const testimonials = [
  {
    text: "Positivus helped us improve our online presence and reach more customers. Their team is professional and always ready to help.",
    name: "John Smith",
    position: "Marketing Director",
  },
  {
    text: "Working with Positivus has been an amazing experience. We have seen great improvements in our digital marketing campaigns.",
    name: "Sarah Johnson",
    position: "Business Owner",
  },
  {
    text: "Their strategies helped our business grow. The communication and support throughout the process were excellent.",
    name: "Michael Brown",
    position: "CEO",
  },
];

function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6">
      <a href="#home" className="text-2xl font-bold tracking-tight">
        ✦ Positivus
      </a>

      <div className="hidden lg:flex items-center gap-8 text-sm">
        <a href="#about" className="hover:text-lime-600">About us</a>
        <a href="#services" className="hover:text-lime-600">Services</a>
        <a href="#case-studies" className="hover:text-lime-600">Use Cases</a>
        <a href="#process" className="hover:text-lime-600">Pricing</a>
        <a href="#team" className="hover:text-lime-600">Blog</a>
      </div>

      <a
        href="#contact"
        className="hidden sm:block border border-black rounded-xl px-5 py-3 hover:bg-black hover:text-white transition"
      >
        Request a quote
      </a>

      <button className="lg:hidden text-2xl" aria-label="Open menu">
        ☰
      </button>
    </nav>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="grid md:grid-cols-2 gap-10 items-center py-12 md:py-20"
    >
      <div>
        <h1 className="text-4xl md:text-6xl font-medium leading-tight max-w-xl">
          Navigating the digital landscape for success
        </h1>

        <p className="text-gray-600 leading-7 mt-7 max-w-md">
          Our digital marketing agency helps businesses grow and succeed
          online through innovative strategies and creative solutions.
        </p>

        <a
          href="#contact"
          className="inline-block bg-[#191A23] text-white px-7 py-4 rounded-xl mt-8 hover:bg-lime-400 hover:text-black transition"
        >
          Book a consultation
        </a>
      </div>

      <div className="flex justify-center">
        <img
          src="/assets/hero-illustration.png"
          alt="Digital marketing illustration"
          className="w-full max-w-lg object-contain"
        />
      </div>
    </section>
  );
}

function Companies() {
  const brands = ["amazon", "dribbble", "HubSpot", "Notion", "NETFLIX", "zoom"];

  return (
    <section className="flex flex-wrap justify-between items-center gap-8 py-8 grayscale opacity-70">
      {brands.map((brand) => (
        <span key={brand} className="text-xl font-bold">
          {brand}
        </span>
      ))}
    </section>
  );
}

function SectionTitle({ title, subtitle }) {
  return (
    <div className="flex flex-col md:flex-row gap-5 items-start md:items-center mb-10">
      <h2 className="text-2xl md:text-3xl font-semibold bg-[#B9FF66] px-2 py-1 rounded">
        {title}
      </h2>
      <p className="text-gray-600 max-w-xl text-sm leading-6">{subtitle}</p>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="py-16">
      <SectionTitle
        title="Services"
        subtitle="Our digital marketing services help your business grow and reach new customers."
      />

      <div className="grid sm:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <div
            key={service.title}
            className={`rounded-3xl border border-black p-7 md:p-9 shadow-[0_5px_0_#191A23] flex justify-between items-center gap-4 min-h-52 ${
              service.green
                ? "bg-[#B9FF66]"
                : index === 2 || index === 5
                ? "bg-[#191A23] text-white"
                : "bg-[#F3F3F3]"
            }`}
          >
            <div className="flex flex-col justify-between h-full">
              <h3 className="text-xl font-semibold max-w-44">
                <span className="bg-[#B9FF66] text-black px-1 rounded">
                  {service.title}
                </span>
              </h3>

              <a
                href="#contact"
                className="mt-8 flex items-center gap-2 text-sm font-medium"
              >
                <span className="bg-[#191A23] text-[#B9FF66] rounded-full w-8 h-8 flex items-center justify-center">
                  ↗
                </span>
                Learn more
              </a>
            </div>

            <img
              src={service.image}
              alt={service.title}
              className="w-28 md:w-36 h-28 object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section
      id="about"
      className="bg-[#F3F3F3] rounded-3xl p-8 md:p-12 my-12 flex flex-col md:flex-row items-center justify-between gap-8"
    >
      <div className="max-w-lg">
        <h2 className="text-2xl md:text-3xl font-semibold">
          Let's make things happen
        </h2>
        <p className="text-gray-600 mt-5 leading-7">
          Contact us today to learn how our digital marketing services can
          help your business grow and succeed.
        </p>
        <a
          href="#contact"
          className="inline-block bg-[#191A23] text-white rounded-xl px-6 py-4 mt-6"
        >
          Get your free proposal
        </a>
      </div>

      <img
        src="/assets/cta-illustration.png"
        alt="Let's grow together"
        className="w-56 md:w-72 object-contain"
      />
    </section>
  );
}

function CaseStudies() {
  return (
    <section id="case-studies" className="py-16">
      <SectionTitle
        title="Case Studies"
        subtitle="Explore how we help businesses achieve their marketing goals."
      />

      <div className="bg-[#191A23] text-white rounded-3xl p-8 md:p-12 grid md:grid-cols-3 gap-8">
        {[
          "For a local restaurant, we implemented an SEO strategy that increased website traffic and online visibility.",
          "For a growing business, we created a PPC campaign that generated more leads and improved conversions.",
          "For an e-commerce brand, we developed a social media strategy that increased engagement and sales.",
        ].map((item, index) => (
          <div
            key={index}
            className={`md:px-6 ${
              index !== 2 ? "md:border-r border-gray-500" : ""
            }`}
          >
            <p className="text-sm leading-7 text-gray-200">{item}</p>
            <a href="#contact" className="text-[#B9FF66] inline-block mt-5">
              Learn more ↗
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

function WorkingProcess() {
  const [active, setActive] = useState(0);

  return (
    <section id="process" className="py-16">
      <SectionTitle
        title="Our Working Process"
        subtitle="Our step-by-step approach helps us deliver the best results."
      />

      <div className="space-y-5">
        {processes.map((process, index) => (
          <div
            key={process.title}
            className={`border border-black rounded-2xl overflow-hidden shadow-[0_4px_0_#191A23] ${
              active === index ? "bg-[#B9FF66]" : "bg-[#F3F3F3]"
            }`}
          >
            <button
              onClick={() => setActive(active === index ? -1 : index)}
              className="w-full flex items-center justify-between p-6 text-left"
              aria-expanded={active === index}
            >
              <div className="flex items-center gap-5">
                <span className="text-3xl font-medium">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-semibold">{process.title}</span>
              </div>

              <span className="w-8 h-8 rounded-full border border-black flex items-center justify-center text-xl">
                {active === index ? "−" : "+"}
              </span>
            </button>

            {active === index && (
              <div className="px-6 pb-7">
                <div className="border-t border-black pt-5">
                  <p className="text-sm leading-7">{process.description}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function Team() {
  return (
    <section id="team" className="py-16">
      <SectionTitle
        title="Team"
        subtitle="Meet the talented people behind our successful digital marketing strategies."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {team.map((member) => (
          <div
            key={member.name}
            className="border border-black rounded-3xl p-6 shadow-[0_4px_0_#191A23]"
          >
            <div className="flex items-center gap-4">
              <img
                src={member.image}
                alt={member.name}
                className="w-20 h-20 rounded-2xl object-cover bg-[#B9FF66]"
              />

              <div>
                <h3 className="font-bold">{member.name}</h3>
                <p className="text-sm text-gray-600">{member.role}</p>
              </div>
            </div>

            <div className="border-t border-black mt-5 pt-4">
              <p className="text-sm text-gray-600">
                Dedicated to creating innovative solutions and helping our
                clients achieve their business goals.
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end mt-8">
        <a
          href="#contact"
          className="bg-[#191A23] text-white px-8 py-4 rounded-xl"
        >
          See all team
        </a>
      </div>
    </section>
  );
}

function Testimonials() {
  const [current, setCurrent] = useState(0);
  const item = testimonials[current];

  return (
    <section className="py-16">
      <SectionTitle
        title="Testimonials"
        subtitle="Hear what our clients say about working with us."
      />

      <div className="bg-[#191A23] text-white rounded-3xl p-8 md:p-14">
        <div className="max-w-3xl mx-auto">
          <div className="border border-[#B9FF66] rounded-3xl p-7 md:p-10 relative">
            <p className="text-base md:text-lg leading-8">
              "{item.text}"
            </p>
            <div className="mt-8">
              <h3 className="text-[#B9FF66] font-semibold">{item.name}</h3>
              <p className="text-sm text-gray-300">{item.position}</p>
            </div>
          </div>

          <div className="flex justify-between items-center mt-10">
            <button
              onClick={() =>
                setCurrent((current - 1 + testimonials.length) % testimonials.length)
              }
              className="text-2xl hover:text-[#B9FF66]"
              aria-label="Previous testimonial"
            >
              ←
            </button>

            <div className="flex gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  aria-label={`Show testimonial ${index + 1}`}
                  className={`w-3 h-3 rounded-full ${
                    current === index ? "bg-[#B9FF66]" : "bg-white"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() =>
                setCurrent((current + 1) % testimonials.length)
              }
              className="text-2xl hover:text-[#B9FF66]"
              aria-label="Next testimonial"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactUs() {
  return (
    <section id="contact" className="py-16">
      <SectionTitle
        title="Contact Us"
        subtitle="Get in touch with our team. We would love to hear from you."
      />

      <div className="bg-[#F3F3F3] rounded-3xl p-7 md:p-12 grid md:grid-cols-2 gap-10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you! Your message has been submitted.");
            e.target.reset();
          }}
          className="space-y-5"
        >
          <div>
            <label className="block mb-2 text-sm">Name</label>
            <input
              type="text"
              placeholder="Your name"
              required
              className="w-full bg-white border border-black rounded-lg p-4 outline-none focus:ring-2 focus:ring-[#B9FF66]"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm">Email</label>
            <input
              type="email"
              placeholder="Your email"
              required
              className="w-full bg-white border border-black rounded-lg p-4 outline-none focus:ring-2 focus:ring-[#B9FF66]"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm">Message</label>
            <textarea
              placeholder="Write your message..."
              rows="5"
              required
              className="w-full bg-white border border-black rounded-lg p-4 outline-none focus:ring-2 focus:ring-[#B9FF66]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#191A23] text-white rounded-xl p-4 hover:bg-[#B9FF66] hover:text-black transition"
          >
            Send Message
          </button>
        </form>

        <div className="hidden md:flex items-center justify-center">
          <img
            src="/assets/contact-illustration.png"
            alt="Contact illustration"
            className="w-full max-w-sm object-contain"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#191A23] text-white rounded-t-3xl p-8 md:p-12 mt-12">
      <div className="flex flex-col md:flex-row justify-between gap-8">
        <div>
          <h2 className="text-2xl font-bold">✦ Positivus</h2>
          <p className="mt-5 text-sm text-gray-300">
            Helping businesses grow through digital marketing.
          </p>
        </div>

        <div className="flex flex-wrap gap-5 text-sm">
          <a href="#about">About us</a>
          <a href="#services">Services</a>
          <a href="#case-studies">Use Cases</a>
          <a href="#team">Team</a>
          <a href="#contact">Contact</a>
        </div>
      </div>

      <div className="border-t border-gray-600 mt-10 pt-8 flex flex-col md:flex-row justify-between gap-5">
        <div className="text-sm text-gray-300">
          <h3 className="inline-block bg-[#B9FF66] text-black px-2 py-1 rounded mb-4">
            Contact us
          </h3>
          <p>Email: hello@positivus.com</p>
          <p>Phone: 555-567-8901</p>
          <p>Address: 123 Business Street</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you for subscribing!");
            e.target.reset();
          }}
          className="bg-[#292A32] p-5 rounded-xl flex flex-col sm:flex-row gap-3 h-fit"
        >
          <input
            type="email"
            placeholder="Email address"
            required
            className="bg-transparent border border-white rounded-lg p-3 outline-none"
          />
          <button className="bg-[#B9FF66] text-black px-5 py-3 rounded-lg font-medium">
            Subscribe
          </button>
        </form>
      </div>

      <div className="border-t border-gray-600 mt-8 pt-6 text-sm text-gray-400">
        © 2026 Positivus. All Rights Reserved.
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto px-5 md:px-10">
      <Navbar />
      <Hero />
      <Companies />
      <Services />
      <CTASection />
      <CaseStudies />
      <WorkingProcess />
      <Team />
      <Testimonials />
      <ContactUs />
      <Footer />
    </main>
  );
}