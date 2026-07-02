import cars from "../data/carsData";
import CarCard from "../components/CarCard";

function Cars() {
  return (
    <section className="py-16 px-6">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold text-center mb-12">
          Our Premium
          <span className="text-yellow-400">
            Cars
          </span>
        </h1>


        <div className="grid 
        sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {cars.map((car) => (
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

export default Cars;