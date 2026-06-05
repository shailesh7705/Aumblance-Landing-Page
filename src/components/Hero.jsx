
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaClock,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";

function Hero({ language }) {
  const content = {
    en: {
      title: "24/7 Emergency Ambulance Service in Lalgudi",
      subtitle:
        "Fast, Reliable and Life-Saving Emergency Medical Transport Available Anytime.",
      call: "Call Now",
      whatsapp: "WhatsApp",
      available: "24/7 Available",
      location: "Serving Lalgudi & Nearby Areas",
      motto: "One Faith • One Humanity • One Service",
    },

    ta: {
      title: "லால்குடியில் 24 மணி நேர அவசர ஆம்புலன்ஸ் சேவை",
      subtitle:
        "வேகமான, நம்பகமான மற்றும் உயிர் காக்கும் மருத்துவ போக்குவரத்து சேவை.",
      call: "இப்போது அழைக்கவும்",
      whatsapp: "வாட்ஸ்அப்",
      available: "24/7 சேவை",
      location: "லால்குடி மற்றும் சுற்றுப்புற பகுதிகளில் சேவை",
      motto: "ஒரே நம்பிக்கை • ஒரே மனிதநேயம் • ஒரே சேவை",
    },
  };

  const t = content[language];

  return (
    <section className="min-h-[90vh] bg-gradient-to-br from-blue-100 via-white to-red-50 relative overflow-hidden">

      {/* Background Effects */}
      <div className="absolute w-96 h-96 bg-blue-300/20 rounded-full blur-3xl -top-20 -left-20"></div>

      <div className="absolute w-96 h-96 bg-red-300/20 rounded-full blur-3xl bottom-0 right-0"></div>

      {/* Thirukkural */}
      <div className="max-w-7xl mx-auto px-6 pt-6 relative z-10">

        <div className="flex justify-center">

          <div className="bg-white shadow-lg border-l-4 border-red-600 rounded-2xl px-8 py-4 max-w-3xl">

            <p className="text-center text-gray-800 font-medium text-lg md:text-xl leading-relaxed">
              அன்பின் வழியது உயிர்நிலை அஃதிலார்க்கு
              <br />
              என்புதோல் போர்த்த உடம்பு.
            </p>

            <p className="text-center text-red-600 text-sm mt-2 font-semibold">
              — திருக்குறள் 80
            </p>

          </div>

        </div>

      </div>

      {/* Hero Content */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="inline-flex items-center gap-2 bg-red-100 text-red-600 px-4 py-2 rounded-full font-semibold mb-6">
            🚑 Emergency Medical Service
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            {t.title}
          </h1>

          <p className="mt-6 text-xl text-gray-600 leading-relaxed">
            {t.subtitle}
          </p>

          <div className="flex flex-wrap gap-6 mt-8">

            <div className="flex items-center gap-2 text-gray-700">
              <FaClock className="text-red-600" />
              {t.available}
            </div>

            <div className="flex items-center gap-2 text-gray-700">
              <FaMapMarkerAlt className="text-blue-600" />
              {t.location}
            </div>

          </div>

          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href="tel:9976091781"
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl flex items-center gap-3 font-bold shadow-lg hover:scale-105 transition-all"
            >
              <FaPhoneAlt />
              {t.call}: 9976091781
            </a>

            <a
              href="https://wa.me/919976091781"
              target="_blank"
              rel="noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl flex items-center gap-3 font-bold shadow-lg hover:scale-105 transition-all"
            >
              <FaWhatsapp />
              {t.whatsapp}
            </a>

          </div>

          <div className="grid grid-cols-3 gap-4 mt-12">

            <div className="bg-white/80 backdrop-blur-md p-4 rounded-xl shadow text-center">
              <h3 className="text-2xl font-bold text-blue-700">24/7</h3>
              <p className="text-sm">Support</p>
            </div>

            <div className="bg-white/80 backdrop-blur-md p-4 rounded-xl shadow text-center">
              <h3 className="text-2xl font-bold text-red-600">Fast</h3>
              <p className="text-sm">Response</p>
            </div>

            <div className="bg-white/80 backdrop-blur-md p-4 rounded-xl shadow text-center">
  <h3 className="text-2xl font-bold text-green-600">25+</h3>
  <p className="text-sm">Years of Service</p>
</div>

          </div>

        </motion.div>

        {/* Right Side Logo */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >

          <img
            src="/annai-logo.png"
            alt="Annai Ambulance Logo"
            className="w-full max-w-md md:max-w-lg object-contain drop-shadow-2xl hover:scale-105 transition duration-300"
          />

          <div className="mt-6 text-center">

            <h3 className="text-3xl font-bold text-blue-700">
              Annai Ambulance
            </h3>

            <p className="text-red-600 font-semibold text-lg">
              Lalgudi
            </p>

            <p className="text-gray-600 mt-3 font-medium">
              {t.motto}
            </p>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;
