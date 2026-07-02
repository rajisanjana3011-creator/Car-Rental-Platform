import cars from "../data/carsData";
import CarCard from "./CarCard";

function FeaturedCars() {
  const featured = cars.slice(0, 3);

  return (
    <section className="py-16 px-6">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-10">
          Featured
          <span className="text-yellow-400">
            Cars
          </span>
        </h2>


        <div className="grid md:grid-cols-3 gap-8">

          {featured.map((car) => (
            <CarCard 
              key={car.id} 
              car={car} 
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default FeaturedCars;