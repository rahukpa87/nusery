"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function HomePage() {
  // Testimonials
  const testimonials = [
    {
      name: "Mr. Nazrul Islam",
      title: "CEO of NAVATECH",
      image:
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80",
      text: "Alazea is a pleasure to work with. Their ideas are creative and their landscaping and planting contacts are excellent.",
    },
    {
      name: "Sarah Johnson",
      title: "Founder of GreenScape",
      image:
        "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=400&q=80",
      text: "Working with Alazea was seamless. They understood our vision and turned it into reality with stunning attention to detail.",
    },
    {
      name: "David Miller",
      title: "Managing Director, BloomTech",
      image:
        "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=400&q=80",
      text: "Their creativity and professionalism are unmatched. They transformed our outdoor space into something truly beautiful.",
    },
  ];

  const [tIndex, setTIndex] = useState(0);

  // Auto-slide testimonials every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setTIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000); // 5 seconds
    return () => clearInterval(interval);
  }, []);

  const next = () => setTIndex((tIndex + 1) % testimonials.length);
  const prev = () => setTIndex((tIndex - 1 + testimonials.length) % testimonials.length);

  const { name, title, image, text } = testimonials[tIndex];

  // 🔹 Team Data
  const team = [
    {
      name: "Joseph Corbin",
      title: "CEO & Founder",
      image:
        "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Tasha Deserio",
      title: "Garden Designer",
      image:
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Cody Baker",
      title: "Plan Manager",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Pearl Kansas",
      title: "Marketer",
      image:
        "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=400&q=80",
    },
  ];

  // 🔹 About Section Data
  const progressData = [
    { label: "Plant Care", percent: 90 },
    { label: "Tree Service", percent: 85 },
    { label: "Garden Design", percent: 95 },
  ];

  const benefits = [
    {
      img: "https://cdn-icons-png.flaticon.com/512/415/415733.png",
      title: "Certified Experts",
      desc: "Our experts are certified professionals with years of experience in plant care and landscaping.",
    },
    {
      img: "https://cdn-icons-png.flaticon.com/512/1029/1029183.png",
      title: "Eco Friendly",
      desc: "We use environment-friendly methods for sustainable gardening and landscaping.",
    },
    {
      img: "https://cdn-icons-png.flaticon.com/512/477/477406.png",
      title: "Affordable Price",
      desc: "We provide quality service at the most competitive prices in the market.",
    },
    {
      img: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
      title: "Customer Support",
      desc: "We are always available to assist you with any gardening or maintenance needs.",
    },
  ];

  return (
    <div className="pt-18 bg-white text-gray-800">
      {/*HERO SECTION */}
      <section className="relative w-full h-[90vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1600&q=80')",
          }}
        ></div>
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 max-w-3xl">
            Plants exist in the weather and light rays that surround them
          </h1>
          {/* <p className="max-w-2xl text-gray-200 mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur
            pellentesque ante nec ipsum iaculis, ac iaculis ipsum porttitor.
          </p> */}
          <div className="flex gap-4 justify-center">
            <a
              href="#"
              className="bg-green-600 text-white px-6 py-3 rounded-full hover:bg-green-700 transition"
            >
              GET STARTED
            </a>
            <a
              href="#contact"
              className="bg-white text-green-700 px-6 py-3 rounded-full hover:bg-gray-100 transition"
            >
              CONTACT US
            </a>
          </div>
        </div>
      </section>

      {/*  ABOUT US SECTION */}
      <section className="py-20 container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-green-700">About Us</h2>
          <p className="text-gray-500">We provide the perfect service for you.</p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row justify-between gap-10"
        >
          {/* Left Text Section */}
          <div className="lg:w-1/2">
            <p className="text-gray-500 mb-10">
              A plant nursery is a facility where plants are propagated, grown, and sold, providing young plants or saplings to the public or to businesses like landscapers. Nurseries offer a wide variety of plants, including those for ornamental, agricultural, forestry, and conservation purposes, and they ensure plants are healthy
            </p>

            {/* Progress Bars with percentage */}
            <div className="space-y-6">
              {progressData.map((bar, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-1">
                    <p className="font-medium text-gray-700">{bar.label}</p>
                    <p className="font-medium text-gray-700">{bar.percent}%</p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${bar.percent}%` }}
                      transition={{ duration: 1, delay: i * 0.2 }}
                      viewport={{ once: true }}
                      className="bg-green-600 h-3 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-6 rounded-2xl shadow-sm hover:shadow-lg transition"
              >
                <img
                  src={benefit.img}
                  alt={benefit.title}
                  className="w-12 mb-4 mx-auto"
                />
                <h5 className="text-xl font-semibold text-green-700 mb-2 text-center">
                  {benefit.title}
                </h5>
                <p className="text-gray-500 text-sm text-center">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/*OUR SERVICES */}
      <section className="py-20 bg-gray-50" id="services">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-green-700">OUR SERVICES</h2>
            <p className="text-gray-500">We provide the perfect service for you.</p>
          </div>

          <div className="flex flex-col lg:flex-row justify-between items-center gap-12">
            <div className="lg:w-1/2 space-y-8">
              {[
                {
                  img: "https://cdn-icons-png.flaticon.com/512/2907/2907248.png",
                  title: "Plants Care",
                  desc: "We take care of your plants with love and expertise.",
                },
                {
                  img: "https://cdn-icons-png.flaticon.com/512/619/619034.png",
                  title: "Pressure Washing",
                  desc: "We clean and restore your outdoor surfaces with care.",
                },
                {
                  img: "https://cdn-icons-png.flaticon.com/512/616/616490.png",
                  title: "Tree Service & Trimming",
                  desc: "Professional trimming and maintenance for healthy trees.",
                },
              ].map((s, i) => (
                <div key={i} className="flex gap-4">
                  <img src={s.img} alt={s.title} className="w-12 h-12" />
                  <div>
                    <h4 className="text-xl font-semibold text-green-700">{s.title}</h4>
                    <p className="text-gray-600 text-sm">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="relative lg:w-1/2 rounded-2xl overflow-hidden shadow-lg h-[200px] sm:h-[150px] lg:h-[300px]"
            >
              <iframe
                src="https://www.youtube.com/embed/aV2yoN-QEs0"
                title="Planting of an Autumn Garden"
                className="w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-white text-center" id="testimonials">
        <h2 className="text-3xl font-bold text-green-700 mb-2">TESTIMONIALS</h2>
        <p className="text-gray-500 mb-8">Some kind words from our clients</p>

        <AnimatePresence mode="wait">
          <motion.div
            key={tIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto bg-gray-50 shadow-lg rounded-2xl p-8"
          >
            <img
              src={image}
              alt={name}
              className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
            />
            <p className="text-gray-600 italic mb-4">“{text}”</p>
            <h4 className="font-semibold text-gray-800">{name}</h4>
            <p className="text-green-600 text-sm">{title}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={prev}
            className="w-8 h-8 rounded-full bg-gray-200 hover:bg-green-600 hover:text-white transition"
          >
            ◀
          </button>
          <button
            onClick={next}
            className="w-8 h-8 rounded-full bg-gray-200 hover:bg-green-600 hover:text-white transition"
          >
            ▶
          </button>
        </div>
      </section>

      {/* OUR TEAM */}
      <section className="py-20 bg-gray-50" id="team">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-green-700 mb-2">OUR TEAM</h2>
          <p className="text-gray-500">
            A team of dedicated, experienced professionals.
          </p>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-4">
          {team.map((member, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow-lg rounded-2xl p-4 hover:shadow-xl transition"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-64 object-cover rounded-xl mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-800">{member.name}</h3>
              <p className="text-green-600 text-sm">{member.title}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 bg-white border-t border-gray-200">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-green-700">Contact us</h2>
          <p className="text-gray-500 mb-6">
            Send us a message, we will call back later
          </p>
        </div>
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <form className="space-y-4">
              <div className="flex gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-1/2 border rounded-lg p-3 focus:outline-none focus:border-green-500"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-1/2 border rounded-lg p-3 focus:outline-none focus:border-green-500"
                />
              </div>
              <input
                type="text"
                placeholder="Subject"
                className="w-full border rounded-lg p-3 focus:outline-none focus:border-green-500"
              />
              <textarea
                rows={5}
                placeholder="Message"
                className="w-full border rounded-lg p-3 focus:outline-none focus:border-green-500"
              ></textarea>
              <button className="bg-green-600 text-white px-6 py-3 rounded-full hover:bg-green-700 transition">
                Send Message
              </button>
            </form>
          </div>

          <div>
            <iframe
              className="w-full h-85 rounded-2xl shadow"
              src="https://www.google.com/maps?q=Adityapur,Jharkhand+Jamshedpur,Jharkhand&output=embed"
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
