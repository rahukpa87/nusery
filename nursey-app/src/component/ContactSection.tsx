
"use client";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-white border-t border-gray-200">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-green-700">Contact us</h2>
        <p className="text-gray-500 mb-6">
          Send us a message, we will call back later
        </p>
      </div>
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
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

        {/* Google Map */}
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
  );
}
