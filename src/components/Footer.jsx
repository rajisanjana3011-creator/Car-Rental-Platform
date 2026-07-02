import { FaCarSide, FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 py-8">

      <div className="max-w-7xl mx-auto px-6 text-center">

        <div className="flex justify-center items-center gap-2 text-yellow-400 text-2xl font-bold">
          <FaCarSide />
          RentRide
        </div>

        <p className="text-gray-400 mt-4">
          Premium car rental service with comfort, safety, and affordable pricing.
        </p>


        <div className="flex justify-center gap-6 mt-5 text-xl">

          <FaFacebook className="hover:text-yellow-400 cursor-pointer transition"/>
          <FaInstagram className="hover:text-yellow-400 cursor-pointer transition"/>
          <FaTwitter className="hover:text-yellow-400 cursor-pointer transition"/>

        </div>


        <p className="text-gray-500 mt-6">
          © 2026 RentRide. All rights reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;