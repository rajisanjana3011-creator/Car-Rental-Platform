import { useParams, Link } from "react-router-dom";
import { FaGasPump, FaUsers, FaCog, FaCheckCircle } from "react-icons/fa";
import cars from "../data/carsData";

function CarDetails() {
  const { id } = useParams();

  const car = cars.find((item) => item.id === Number(id));

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 text-2xl">
        Car not found
      </div>
    );
  }

  return (
    <section className="min-h-screen py-16 px-6 bg-black text-white">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">

        {/* Car Image */}
        <div className="overflow-hidden rounded-3xl shadow-2xl">
          <img
            src={car.image}
            alt={car.name}
            className="w-full h-full object-cover hover:scale-110 transition duration-500"
          />
        </div>


        {/* Car Information */}
        <div>

          <h1 className="text-5xl font-bold">
            {car.name}
          </h1>

          <p className="mt-3 text-yellow-400 text-3xl font-semibold">
            ${car.price} / Day
          </p>


          {/* Specifications */}
          <div className="grid grid-cols-3 gap-4 mt-8">

            <div className="bg-gray-900 p-4 rounded-xl text-center">
              <FaGasPump className="mx-auto text-yellow-400 text-2xl mb-2" />
              <p>{car.fuel}</p>
            </div>

            <div className="bg-gray-900 p-4 rounded-xl text-center">
              <FaUsers className="mx-auto text-yellow-400 text-2xl mb-2" />
              <p>{car.seats} Seats</p>
            </div>

            <div className="bg-gray-900 p-4 rounded-xl text-center">
              <FaCog className="mx-auto text-yellow-400 text-2xl mb-2" />
              <p>{car.transmission}</p>
            </div>

          </div>


          {/* Features */}
          <div className="mt-10">

            <h2 className="text-2xl font-bold mb-5">
              Features
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">

              {
                car.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-gray-900 p-3 rounded-lg"
                  >
                    <FaCheckCircle className="text-green-400" />
                    <span>{feature}</span>
                  </div>
                ))
              }

            </div>

          </div>


          {/* Booking Button */}
          <div className="mt-10 flex gap-4">

            <Link
              to="/booking"
              className="bg-yellow-400 text-black px-8 py-3 rounded-xl font-bold hover:bg-yellow-500 transition"
            >
              Book Now
            </Link>


            <Link
              to="/cars"
              className="border border-yellow-400 px-8 py-3 rounded-xl hover:bg-yellow-400 hover:text-black transition"
            >
              Back
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default CarDetails;