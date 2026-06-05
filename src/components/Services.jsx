
import {
  FaAmbulance,
  FaHospital,
  FaHeartbeat,
  FaRoad,
} from "react-icons/fa";

function Services() {
  const services = [
    {
      title: "Emergency Ambulance",
      icon: <FaAmbulance />,
      description: "Immediate emergency response and patient transportation.",
    },
    {
      title: "Patient Transfer",
      icon: <FaHeartbeat />,
      description: "Safe and comfortable patient transfer services.",
    },
    {
      title: "Hospital Pickup & Drop",
      icon: <FaHospital />,
      description: "Reliable transport to and from hospitals.",
    },
    {
      title: "24/7 Available",
      icon: <FaHeartbeat />,
      description: "Supefast safe and comfortable.",
    },
    {
      title: "Oxygen Support Ambulance",
      icon: <FaAmbulance />,
      description: "Equipped with oxygen support for critical patients.",
    },
    {
      title: "Long Distance Ambulance",
      icon: <FaRoad />,
      description: "Safe long-distance patient transportation services.",
    },
  ];

  return (
    <section
      id="services"
      className="py-24 bg-gradient-to-b from-gray-50 to-blue-50 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">

          <span className="bg-red-100 text-red-600 px-4 py-2 rounded-full font-semibold">
            🚑 Our Services
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-6 text-gray-900">
            Professional Ambulance Services
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Fast, safe and reliable ambulance services available 24/7.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => (
            <div
              key={index}
              className="
                bg-white
                rounded-3xl
                shadow-lg
                p-8
                hover:-translate-y-3
                hover:shadow-2xl
                transition-all
                duration-500
                border-t-4
                border-red-500
              "
            >

              <div className="text-5xl text-red-600 mb-5">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {service.description}
              </p>

              <a
                href="tel:9976091781"
                className="
                  inline-block
                  mt-6
                  text-red-600
                  font-bold
                  hover:translate-x-2
                  transition
                "
              >
                📞 Call Now →
              </a>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Services;