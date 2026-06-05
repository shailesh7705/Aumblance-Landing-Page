
import { FaPhoneAlt } from "react-icons/fa";

function Navbar({ language, setLanguage }) {
  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg shadow-lg border-b border-gray-100">

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">

        <div className="flex items-center justify-between">

          {/* Logo Section */}
          <div className="flex items-center gap-4">

            <img
              src="/annai-logo.png"
              alt="Annai Ambulance Logo"
              className="
                w-22
                h-22
                object-contain
                hover:scale-105
                transition
                duration-300
              "
            />

            <div>

              <h1 className="text-xl md:text-2xl font-extrabold text-blue-700 leading-tight">
                Annai Ambulance
              </h1>

              <p className="text-xs text-red-600 font-semibold">
                25+ Years of Trusted Service
              </p>

            </div>

          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8 font-semibold">

            <a
              href="#about"
              className="hover:text-blue-600 transition"
            >
              {language === "en"
                ? "About"
                : "எங்களை பற்றி"}
            </a>

            <a
              href="#services"
              className="hover:text-blue-600 transition"
            >
              {language === "en"
                ? "Services"
                : "சேவைகள்"}
            </a>

            <a
              href="#areas"
              className="hover:text-blue-600 transition"
            >
              {language === "en"
                ? "Areas"
                : "பகுதிகள்"}
            </a>

            <a
              href="#contact"
              className="hover:text-blue-600 transition"
            >
              {language === "en"
                ? "Contact"
                : "தொடர்பு"}
            </a>

          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">

            {/* Language Switch */}
            <div className="flex rounded-xl overflow-hidden shadow-lg border-2 border-gray-200">

              <button
  onClick={() => setLanguage("en")}
  className={`px-3 md:px-4 py-2 md:py-3 text-sm md:text-base font-bold transition  ${
                  language === "en"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-700"
                }`}
              >
                EN
              </button>

              <button
  onClick={() => setLanguage("ta")}
  className={`px-3 md:px-4 py-2 md:py-3 text-sm md:text-base font-bold transition ${
                  language === "ta"
                    ? "bg-green-600 text-white"
                    : "bg-white text-gray-700"
                }`}
              >
                தமிழ்
              </button>

            </div>

            {/* Emergency Call Button */}
            <a
              href="tel:9976091781"
              className="
                hidden
                md:flex
                items-center
                gap-2
                bg-red-600
                hover:bg-red-700
                text-white
                px-6
                py-3
                rounded-xl
                font-bold
                shadow-lg
                hover:scale-105
                transition-all
                duration-300
              "
            >
              <FaPhoneAlt />
              Call Now
            </a>

          </div>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;
