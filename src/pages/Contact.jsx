import { useState } from "react";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

function Contact() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("Your message has been sent successfully!");
  };

  return (
    <section className="min-h-screen bg-black text-white py-16 px-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold text-center">
          Contact <span className="text-yellow-400">Us</span>
        </h1>

        <div className="grid md:grid-cols-2 gap-10 mt-12">

          <div className="bg-gray-900 p-8 rounded-3xl">

            <h2 className="text-2xl font-bold mb-6">
              Get In Touch
            </h2>

            <div className="space-y-4 text-gray-300">

              <p className="flex items-center gap-3">
                <FaEnvelope className="text-yellow-400"/>
                support@rentrid.com
              </p>

              <p className="flex items-center gap-3">
                <FaPhone className="text-yellow-400"/>
                +91 9876543210
              </p>

              <p className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-yellow-400"/>
                Chennai, India
              </p>

            </div>


            <div className="flex gap-5 mt-8 text-2xl">

              <FaFacebook className="hover:text-yellow-400 cursor-pointer transition"/>
              <FaInstagram className="hover:text-yellow-400 cursor-pointer transition"/>
              <FaTwitter className="hover:text-yellow-400 cursor-pointer transition"/>

            </div>

          </div>


          <form
            onSubmit={handleSubmit}
            className="bg-gray-900 p-8 rounded-3xl space-y-5"
          >

            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-black p-3 rounded-lg border border-gray-700"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-black p-3 rounded-lg border border-gray-700"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full bg-black p-3 rounded-lg border border-gray-700"
            />

            <button
              className="w-full bg-yellow-400 text-black py-3 rounded-lg font-bold hover:bg-yellow-500 transition"
            >
              Send Message
            </button>


            {message && (
              <p className="text-green-400 text-center">
                {message}
              </p>
            )}

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;