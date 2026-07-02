import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="min-h-[85vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">

        <div className="flex flex-col justify-center">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Drive Your Dream
            <span className="text-yellow-400"> Car Today</span>
          </h1>

          <p className="mt-6 text-gray-400 text-lg">
            Choose from luxury, sports, and family cars at affordable prices.
            Fast booking, premium service, and unforgettable journeys.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              to="/cars"
              className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:scale-105 transition"
            >
              Explore Cars
            </Link>

            <Link
              to="/about"
              className="border border-yellow-400 px-6 py-3 rounded-lg hover:bg-yellow-400 hover:text-black transition"
            >
              Learn More
            </Link>
          </div>
        </div>


        <div className="flex justify-center items-center">
          <img
            src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d"
            alt="Luxury Car"
            className="rounded-3xl shadow-2xl hover:scale-105 transition duration-500"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;