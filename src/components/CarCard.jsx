import { Link } from "react-router-dom";
import { FaGasPump, FaUsers, FaCog } from "react-icons/fa";

function CarCard({ car }) {
  return (
    <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg 
    hover:-translate-y-2 transition duration-300">
      
      <img
        src={car.image}
        alt={car.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">

        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">
            {car.name}
          </h2>

          <span
            className={`text-sm px-3 py-1 rounded-full ${
              car.available
              ? "bg-green-600"
              : "bg-red-600"
            }`}
          >
            {car.available ? "Available" : "Booked"}
          </span>
        </div>


        <p className="text-yellow-400 mt-2 text-lg font-semibold">
          ${car.price} / Day
        </p>


        <div className="flex justify-between mt-5 text-gray-400">

          <div className="flex items-center gap-2">
            <FaGasPump />
            {car.fuel}
          </div>

          <div className="flex items-center gap-2">
            <FaUsers />
            {car.seats} Seats
          </div>

          <div className="flex items-center gap-2">
            <FaCog />
            {car.transmission}
          </div>

        </div>


        <Link
          to={`/cars/${car.id}`}
          className="block text-center mt-6 bg-yellow-400 
          text-black py-2 rounded-lg font-semibold 
          hover:bg-yellow-500 transition"
        >
          View Details
        </Link>

      </div>

    </div>
  );
}

export default CarCard;