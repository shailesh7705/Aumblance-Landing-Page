
import { FaAmbulance, FaBolt, FaUserNurse, FaHandsHelping } from "react-icons/fa";

function QuickContact({ language }) {
  const content = {
    en: [
      {
        icon: <FaAmbulance />,
        title: "24 Hours Service",
      },
      {
        icon: <FaBolt />,
        title: "Emergency Response",
      },
      {
        icon: <FaUserNurse />,
        title: "Trained Staff",
      },
      {
        icon: <FaHandsHelping />,
        title: "Immediate Assistance",
      },
    ],

    ta: [
      {
        icon: <FaAmbulance />,
        title: "24 மணி நேர சேவை",
      },
      {
        icon: <FaBolt />,
        title: "அவசர உதவி",
      },
      {
        icon: <FaUserNurse />,
        title: "பயிற்சி பெற்ற ஊழியர்கள்",
      },
      {
        icon: <FaHandsHelping />,
        title: "உடனடி உதவி",
      },
    ],
  };

  const items = content[language];

  return (
    <section className="py-16 bg-blue-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-6">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              <div className="text-4xl text-blue-600 flex justify-center mb-4">
                {item.icon}
              </div>

              <h3 className="font-bold text-lg">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default QuickContact;