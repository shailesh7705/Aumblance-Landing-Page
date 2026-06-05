import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaWhatsapp,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-br from-blue-50 via-white to-red-50 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">

          <span className="bg-red-100 text-red-600 px-4 py-2 rounded-full font-semibold">
            📞 Contact Annai Ambulance
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-6 text-gray-900">
            Need Emergency Assistance?
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Our team is available 24 hours a day to provide immediate
            ambulance support in Lalgudi and surrounding areas.
          </p>

        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {/* Phone */}
          <div
            className="
              bg-white
              rounded-3xl
              p-8
              shadow-xl
              hover:-translate-y-3
              hover:shadow-2xl
              transition-all
              duration-500
              text-center
            "
          >

            <div className="w-20 h-20 mx-auto rounded-full bg-red-100 flex items-center justify-center text-red-600 text-3xl mb-6">
              <FaPhoneAlt />
            </div>

            <h3 className="text-2xl font-bold mb-3">
              Call Us
            </h3>

            <p className="text-gray-600">
              9976091781
            </p>

            <p className="text-gray-600">
              9787757475
            </p>

          </div>

          {/* Location */}
          <div
            className="
              bg-white
              rounded-3xl
              p-8
              shadow-xl
              hover:-translate-y-3
              hover:shadow-2xl
              transition-all
              duration-500
              text-center
            "
          >

            <div className="w-20 h-20 mx-auto rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-3xl mb-6">
              <FaMapMarkerAlt />
            </div>

            <h3 className="text-2xl font-bold mb-3">
              Location
            </h3>

            <p className="text-gray-600">
              Lalgudi
            </p>

            <p className="text-gray-600">
              Tamil Nadu
            </p>

          </div>

          {/* Availability */}
          <div
            className="
              bg-white
              rounded-3xl
              p-8
              shadow-xl
              hover:-translate-y-3
              hover:shadow-2xl
              transition-all
              duration-500
              text-center
            "
          >

            <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center text-green-600 text-3xl mb-6">
              <FaClock />
            </div>

            <h3 className="text-2xl font-bold mb-3">
              Availability
            </h3>

            <p className="text-gray-600">
              24 Hours
            </p>

            <p className="text-gray-600">
              7 Days a Week
            </p>

          </div>

        </div>

        {/* CTA Section */}
        <div className="mt-16">

          <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-3xl p-10 text-center text-white shadow-2xl">

            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              🚑 Emergency? Call Immediately
            </h3>

            <p className="mb-8 text-red-100">
              Every second matters during an emergency.
              Our team is ready to assist you.
            </p>

            <div className="flex flex-wrap justify-center gap-4">

              <a
                href="tel:9976091781"
                className="
                  bg-white
                  text-red-600
                  px-8
                  py-4
                  rounded-xl
                  font-bold
                  hover:scale-105
                  transition
                "
              >
                📞 Call 9976091781
              </a>

              <a
                href="https://wa.me/919976091781"
                target="_blank"
                rel="noreferrer"
                className="
                  bg-green-500
                  text-white
                  px-8
                  py-4
                  rounded-xl
                  font-bold
                  hover:scale-105
                  transition
                  inline-flex
                  items-center
                  gap-2
                "
              >
                <FaWhatsapp />
                WhatsApp Us
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;
