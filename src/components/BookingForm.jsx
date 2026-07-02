import { useState } from "react";
import { FaUser, FaCalendarAlt, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    pickupDate: "",
    returnDate: "",
    location: "",
    contact: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  // Validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.pickupDate) {
      newErrors.pickupDate = "Pickup date is required";
    }

    if (!formData.returnDate) {
      newErrors.returnDate = "Return date is required";
    }

    if (
      formData.pickupDate &&
      formData.returnDate &&
      formData.returnDate < formData.pickupDate
    ) {
      newErrors.returnDate =
        "Return date must be after pickup date";
    }

    if (!formData.location.trim()) {
      newErrors.location = "Location is required";
    }

    if (!/^[0-9]{10}$/.test(formData.contact)) {
      newErrors.contact = "Enter a valid 10 digit number";
    }

    return newErrors;
  };

  // Submit Form
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSuccess("Car booked successfully! 🚗");

    setFormData({
      name: "",
      pickupDate: "",
      returnDate: "",
      location: "",
      contact: "",
    });
  };

  return (
    <section className="min-h-screen bg-black text-white py-16 px-6">

      <div className="max-w-3xl mx-auto bg-gray-900 rounded-3xl shadow-2xl p-8">

        <h1 className="text-4xl font-bold text-center mb-8">
          Book Your
          <span className="text-yellow-400"> Car</span>
        </h1>


        {success && (
          <div className="bg-green-600 p-3 rounded-lg mb-6 text-center">
            {success}
          </div>
        )}


        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <div>
            <label className="flex items-center gap-2 mb-2 text-gray-300">
              <FaUser />
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full bg-black border border-gray-700 rounded-lg p-3 focus:border-yellow-400 outline-none"
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.name}
            </p>
          </div>


          {/* Pickup Date */}
          <div>
            <label className="flex items-center gap-2 mb-2 text-gray-300">
              <FaCalendarAlt />
              Pickup Date
            </label>

            <input
              type="date"
              name="pickupDate"
              value={formData.pickupDate}
              onChange={handleChange}
              className="w-full bg-black border border-gray-700 rounded-lg p-3"
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.pickupDate}
            </p>
          </div>


          {/* Return Date */}
          <div>
            <label className="flex items-center gap-2 mb-2 text-gray-300">
              <FaCalendarAlt />
              Return Date
            </label>

            <input
              type="date"
              name="returnDate"
              value={formData.returnDate}
              onChange={handleChange}
              className="w-full bg-black border border-gray-700 rounded-lg p-3"
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.returnDate}
            </p>
          </div>


          {/* Location */}
          <div>
            <label className="flex items-center gap-2 mb-2 text-gray-300">
              <FaMapMarkerAlt />
              Pickup Location
            </label>

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter pickup location"
              className="w-full bg-black border border-gray-700 rounded-lg p-3"
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.location}
            </p>
          </div>


          {/* Contact */}
          <div>
            <label className="flex items-center gap-2 mb-2 text-gray-300">
              <FaPhone />
              Contact Number
            </label>

            <input
              type="tel"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="Enter mobile number"
              className="w-full bg-black border border-gray-700 rounded-lg p-3"
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.contact}
            </p>
          </div>


          {/* Button */}
          <button
            type="submit"
            className="w-full bg-yellow-400 text-black py-3 rounded-lg font-bold hover:bg-yellow-500 transition duration-300"
          >
            Confirm Booking
          </button>

        </form>

      </div>

    </section>
  );
}

export default BookingForm;