
import {
  FaClock,
  FaUserNurse,
  FaHeartbeat,
  FaShieldAlt,
  FaAmbulance,
  FaAward,
} from "react-icons/fa";

function WhyChooseUs() {
  const features = [
    {
      icon: <FaClock />,
      title: "24/7 Availability",
      desc: "Emergency ambulance service available day and night.",
    },
    {
      icon: <FaUserNurse />,
      title: "Experienced Team",
      desc: "Professional staff dedicated to patient care.",
    },
    {
      icon: <FaHeartbeat />,
      title: "Patient Safety First",
      desc: "Every patient is handled with utmost care and attention.",
    },
    {
      icon: <FaAmbulance />,
      title: "Quick Response",
      desc: "Rapid emergency response when every second matters.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Trusted Service",
      desc: "Serving families with reliability and compassion.",
    },
    {
      icon: <FaAward />,
      title: "25+ Years of Service",
      desc: "A legacy of helping people during critical situations.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">
            Why Choose Annai Ambulance
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-6 text-gray-900">
            Trusted Emergency Care For 25+ Years
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Dedicated to providing fast, safe and compassionate ambulance
            services in Lalgudi and surrounding areas.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((item, index) => (
            <div
              key={index}
              className="
                group
                bg-gradient-to-br
                from-white
                to-blue-50
                p-8
                rounded-3xl
                shadow-lg
                hover:shadow-2xl
                hover:-translate-y-3
                transition-all
                duration-500
              "
            >

              <div
                className="
                  w-16
                  h-16
                  rounded-2xl
                  bg-red-100
                  text-red-600
                  flex
                  items-center
                  justify-center
                  text-3xl
                  mb-6
                  group-hover:scale-110
                  transition
                "
              >
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {item.desc}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;
