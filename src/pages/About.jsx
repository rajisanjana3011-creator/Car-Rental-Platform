import { FaCar, FaShieldAlt, FaClock, FaHeadset } from "react-icons/fa";

function About() {
  const services = [
    {
      icon: <FaCar />,
      title: "Luxury Cars",
      desc: "Choose from premium and comfortable vehicles for every journey.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Safe Driving",
      desc: "All our cars are regularly inspected and maintained for safety.",
    },
    {
      icon: <FaClock />,
      title: "24/7 Support",
      desc: "Our team is available anytime to help with your rental needs.",
    },
    {
      icon: <FaHeadset />,
      title: "Customer Service",
      desc: "Fast and friendly assistance for a smooth rental experience.",
    },
  ];

  return (
    <section className="min-h-screen bg-black text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold text-center">
          About <span className="text-yellow-400">RentRide</span>
        </h1>

        <p className="text-gray-400 text-center max-w-3xl mx-auto mt-6 text-lg">
          RentRide is a modern car rental platform offering luxury,
          family, and sports cars at affordable prices. We provide a
          smooth booking experience with reliable service and premium
          vehicles.
        </p>

        <div className="grid md:grid-cols-4 gap-6 mt-14">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-900 p-6 rounded-2xl text-center
              hover:-translate-y-2 transition duration-300"
            >
              <div className="text-yellow-400 text-4xl mb-4 flex justify-center">
                {service.icon}
              </div>

              <h2 className="text-xl font-semibold mb-2">
                {service.title}
              </h2>

              <p className="text-gray-400">
                {service.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default About;