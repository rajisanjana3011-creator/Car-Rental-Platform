import { useState } from "react";
import carsData from "../data/carsData";
import CarCard from "./CarCard";

function SearchFilter() {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("");
  const [fuel, setFuel] = useState("");
  const [transmission, setTransmission] = useState("");
  const [price, setPrice] = useState(200);

  const filteredCars = carsData.filter((car) => {
    return (
      car.name.toLowerCase().includes(search.toLowerCase()) &&
      (brand === "" || car.brand === brand) &&
      (fuel === "" || car.fuel === fuel) &&
      (transmission === "" || car.transmission === transmission) &&
      car.price <= price
    );
  });

  return (
    <section className="py-16 px-6 bg-gray-950">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-10">
          Find Your 
          <span className="text-yellow-400"> Perfect Car</span>
        </h2>


        {/* Filter Section */}
        <div className="grid md:grid-cols-5 gap-5 bg-gray-900 p-6 rounded-2xl shadow-xl">

          {/* Search */}
          <input
            type="text"
            placeholder="Search car..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-black text-white p-3 rounded-lg outline-none border border-gray-700 focus:border-yellow-400"
          />


          {/* Brand */}
          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="bg-black text-white p-3 rounded-lg border border-gray-700 focus:border-yellow-400"
          >
            <option value="">All Brands</option>
            <option>BMW</option>
            <option>Audi</option>
            <option>Tesla</option>
            <option>Toyota</option>
          </select>


          {/* Fuel Type */}
          <select
            value={fuel}
            onChange={(e) => setFuel(e.target.value)}
            className="bg-black text-white p-3 rounded-lg border border-gray-700"
          >
            <option value="">All Fuel</option>
            <option>Petrol</option>
            <option>Diesel</option>
            <option>Electric</option>
          </select>


          {/* Transmission */}
          <select
            value={transmission}
            onChange={(e) => setTransmission(e.target.value)}
            className="bg-black text-white p-3 rounded-lg border border-gray-700"
          >
            <option value="">All Transmission</option>
            <option>Automatic</option>
            <option>Manual</option>
          </select>


          {/* Price */}
          <div className="flex flex-col justify-center">
            <label className="text-gray-400 text-sm">
              Max Price: ${price}/Day
            </label>

            <input
              type="range"
              min="50"
              max="200"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="accent-yellow-400"
            />
          </div>

        </div>


        {/* Results */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

          {
            filteredCars.length > 0 ? (
              filteredCars.map((car) => (
                <CarCard 
                  key={car.id}
                  car={car}
                />
              ))
            ) : (
              <p className="text-red-500 text-xl">
                No cars found
              </p>
            )
          }

        </div>

      </div>
    </section>
  );
}

export default SearchFilter;