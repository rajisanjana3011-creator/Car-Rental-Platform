import Hero from "../components/Hero";
import SearchFilter from "../components/SearchFilter";
import FeaturedCars from "../components/FeaturedCars";

function Home() {
  return (
    <>
      <Hero />

      <SearchFilter />

      <FeaturedCars />
    </>
  );
}

export default Home;