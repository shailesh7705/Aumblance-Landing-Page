
function EmergencyProcess() {
  const steps = [
    "Call Annai Ambulance",
    "Share Your Location",
    "Ambulance Dispatched",
    "Safe Hospital Transfer",
  ];

  return (
    <section className="py-20 bg-gray-50">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-14">
          How It Works
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-2xl p-8 text-center hover:-translate-y-2 transition"
            >
              <div className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center mx-auto mb-5 text-xl font-bold">
                {index + 1}
              </div>

              <h3 className="font-semibold">
                {step}
              </h3>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default EmergencyProcess;
