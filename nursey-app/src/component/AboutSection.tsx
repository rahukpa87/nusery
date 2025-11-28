"use client";

import { motion } from "framer-motion";
import { PhoneIcon, EnvelopeIcon, MapPinIcon } from "@heroicons/react/24/solid";

export default function AboutSection() {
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

  return (
    <>
      {/* NURSERY / ABOUT SECTION */}
      <section className=" pt-24 max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* Left Content */}
        <div>
          <div className="inline-flex items-center gap-2 bg-gray-200 px-4 py-1 rounded-full text-sm font-medium">
            <span>ABOUT OUR GARDEN</span>
          </div>

          <h1 className="text-4xl font-bold mt-6 leading-tight text-gray-900">
            Professional Company For <br /> Nursery Plant
          </h1>

          <p className="text-gray-600 mt-4">
            On the other hand, we with righteous indignation and dislike
            through shrinking from toil.
          </p>

          <h2 className="text-xl font-semibold mt-6 text-gray-800">
            We Take Care Of Your Garden 24/7 Hours Services
          </h2>

          <div className="grid grid-cols-2 gap-y-4 mt-4 text-gray-700">
            <p className="flex items-center gap-2">✅ Tree Farming</p>
            <p className="flex items-center gap-2">✅ Stump Removal</p>
            <p className="flex items-center gap-2">✅ Tree Plant Care</p>
            <p className="flex items-center gap-2">✅ Lawn Exhibition</p>
            <p className="flex items-center gap-2">✅ Climate Change</p>
            <p className="flex items-center gap-2">✅ Emergency Services</p>
          </div>

          <button className="mt-8 bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-900 transition">
            More About Us →
          </button>
        </div>

        {/* Right Image Grid */}
        <div className="grid grid-cols-2 gap-5">
          <div className="relative group rounded-xl overflow-hidden h-full">
            <img
              src="https://images.pexels.com/photos/4751978/pexels-photo-4751978.jpeg"
              className="rounded-xl h-full object-cover transform group-hover:scale-105 transition duration-500"
              alt="Plants"
            />
          </div>

          <div className="flex flex-col gap-5">
            <div className="relative group rounded-xl overflow-hidden h-1/2">
              <img
                src="https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?cs=srgb&dl=pexels-akilmazumder-1072824.jpg&fm=jpg"
                className="rounded-xl h-full object-cover transform group-hover:scale-105 transition duration-500"
                alt="Flower"
              />
            </div>

            <div className="relative rounded-xl overflow-hidden h-1/2 group">
              <img
                src="https://images.pexels.com/photos/1022921/pexels-photo-1022921.jpeg"
                className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
                alt="Green background"
              />

              <div className="absolute bottom-4 left-4 bg-green-800 text-white px-6 py-3 rounded-lg flex items-center gap-3">
                <span className="bg-white text-green-700 p-2 rounded-full">💰</span>
                <span>7+ Years of Experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR TEAM SECTION */}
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

      {/* CONTACT HEADER SECTION */}
      <section className=" pb-16 w-full bg-gray-100 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Logo */}
          <div className="flex items-center gap-2 text-3xl font-bold">
            {/* <img
              src="https://cdn-icons-png.flaticon.com/512/7666/7666107.png"
              alt="logo"
              className="w-10 h-10"
            /> */}
            <span>   🌿 PlantFlix</span>
          </div>

          {/* Contact Items */}
          <div className="flex flex-col md:flex-row gap-10 text-gray-800">

            {/* Phone */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center bg-black text-white rounded-full">
                <PhoneIcon className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold">Phone:</p>
                <p>(684) 555-0102</p>
              </div>
            </div>

            <div className="hidden md:block w-px bg-gray-400"></div>

            {/* Email */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center bg-black text-white rounded-full">
                <EnvelopeIcon className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold">Email:</p>
                <p>supportplantflix@domain.com</p>
              </div>
            </div>

            <div className="hidden md:block w-px bg-gray-400"></div>

            {/* Location */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center bg-black text-white rounded-full">
                <MapPinIcon className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold">Location:</p>
                <p>Delhi, India</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
