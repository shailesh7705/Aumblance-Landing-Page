
import {
  FaMapMarkerAlt,
  FaLocationArrow,
} from "react-icons/fa";

function ServiceAreas() {
  const areas = [
    "Lalgudi",
    "Trichy",
    "Samayapuram",
    "Pullambadi",
    "Nearby Areas",
  ];

  return (
    <section id="areas" className="py-24 bg-blue-50 scroll-mt-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">
            📍 Service Areas
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-6">
            Areas We Serve
          </h2>

          <p className="text-gray-600 mt-4">
            Fast ambulance services across Lalgudi and surrounding regions.
          </p>

        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">

          {areas.map((area, index) => (
            <div
              key={index}
              className="
                bg-white
                rounded-3xl
                p-8
                shadow-lg
                text-center
                hover:-translate-y-3
                hover:shadow-2xl
                transition-all
                duration-500
              "
            >

              <div className="w-16 h-16 mx-auto bg-red-100 rounded-full flex items-center justify-center text-red-600 text-2xl mb-4">
                <FaMapMarkerAlt />
              </div>

              <h3 className="font-bold text-lg">
                {area}
              </h3>

            </div>
          ))}

        </div>

        <div className="mt-12 text-center">

          <a
            href="tel:9976091781"
            className="bg-red-600 text-white px-8 py-4 rounded-xl font-bold inline-flex items-center gap-2 hover:bg-red-700 transition"
          >
            <FaLocationArrow />
            Request Ambulance
          </a>

        </div>

      </div>

    </section>
  );
}

export default ServiceAreas;
