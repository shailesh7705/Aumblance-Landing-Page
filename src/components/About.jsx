
function About({ language }) {
  const content = {
    en: {
      title: "About Annai Ambulance",
      text: "Annai Ambulance is dedicated to providing safe, fast and reliable emergency medical transportation services in Lalgudi and surrounding areas. Our commitment is to ensure timely patient care with professional staff and well-equipped ambulances available 24 hours a day.",
      trust: "Trusted Emergency Care",
      call: "Call Now",
    },

    ta: {
      title: "அன்னை ஆம்புலன்ஸ் பற்றி",
      text: "அன்னை ஆம்புலன்ஸ் லால்குடி மற்றும் சுற்றுப்புற பகுதிகளில் பாதுகாப்பான, வேகமான மற்றும் நம்பகமான மருத்துவ போக்குவரத்து சேவையை வழங்குகிறது. 24 மணி நேரமும் தரமான சேவையை வழங்க உறுதிபூண்டுள்ளோம்.",
      trust: "நம்பகமான அவசர சேவை",
      call: "இப்போது அழைக்கவும்",
    },
  };

  const t = content[language];

  return (
    <section
      id="about"
      className="py-20 bg-white scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Image Side */}
          <div>
            <img
              src="/about-ambulance.jpg"
              alt="Ambulance"
              className="
                rounded-3xl
                shadow-2xl
                hover:scale-[1.02]
                transition-all
                duration-500
              "
            />
          </div>

          {/* Content Side */}
          <div>

            <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold mb-4">
              🚑 {t.trust}
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-blue-700 mb-6">
              {t.title}
            </h2>

            <p className="text-gray-600 leading-8 text-lg">
              {t.text}
            </p>

            {/* Feature Cards */}
            <div className="grid grid-cols-2 gap-4 mt-8">

              <div className="bg-white shadow-lg rounded-2xl p-4 hover:-translate-y-1 transition">
                <div className="text-red-600 text-2xl mb-2">❤️</div>
                <h4 className="font-bold">
                  {language === "en"
                    ? "Patient Safety"
                    : "நோயாளர் பாதுகாப்பு"}
                </h4>
                <p className="text-sm text-gray-500">
                  {language === "en"
                    ? "Safety is our first priority."
                    : "பாதுகாப்பே எங்கள் முதன்மை."}
                </p>
              </div>

              <div className="bg-white shadow-lg rounded-2xl p-4 hover:-translate-y-1 transition">
                <div className="text-blue-600 text-2xl mb-2">⚡</div>
                <h4 className="font-bold">
                  {language === "en"
                    ? "Quick Response"
                    : "விரைவு உதவி"}
                </h4>
                <p className="text-sm text-gray-500">
                  {language === "en"
                    ? "Immediate emergency support."
                    : "உடனடி அவசர சேவை."}
                </p>
              </div>

              <div className="bg-white shadow-lg rounded-2xl p-4 hover:-translate-y-1 transition">
                <div className="text-green-600 text-2xl mb-2">👨‍⚕️</div>
                <h4 className="font-bold">
                  {language === "en"
                    ? "Trained Staff"
                    : "பயிற்சி பெற்ற குழு"}
                </h4>
                <p className="text-sm text-gray-500">
                  {language === "en"
                    ? "Professional assistance."
                    : "தொழில்முறை உதவி."}
                </p>
              </div>

              <div className="bg-white shadow-lg rounded-2xl p-4 hover:-translate-y-1 transition">
                <div className="text-yellow-500 text-2xl mb-2">🕒</div>
                <h4 className="font-bold">
                  {language === "en"
                    ? "24/7 Service"
                    : "24/7 சேவை"}
                </h4>
                <p className="text-sm text-gray-500">
                  {language === "en"
                    ? "Always available."
                    : "எப்போதும் சேவையில்."}
                </p>
              </div>

            </div>

            {/* Call Button */}
            <div className="mt-8">
              <a
                href="tel:9976091781"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold shadow-lg inline-block transition"
              >
                📞 {t.call}
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;