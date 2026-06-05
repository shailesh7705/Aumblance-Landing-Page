
function Stats() {
  const stats = [
    {
      number: "24/7",
      title: "Service Available",
    },
    {
      number: "5+",
      title: "Service Areas",
    },
    {
      number: "100%",
      title: "Patient Care",
    },
    {
      number: "365",
      title: "Days Support",
    },
  ];

  return (
    <section className="py-20 bg-linear-to-r from-blue-600 to-blue-800 text-white">
      <div className="max-w-6xl mx-auto px-4">

        <div className="grid md:grid-cols-4 gap-8 text-center">

          {stats.map((item, index) => (
            <div key={index}>
              <h2 className="text-5xl font-bold">
                {item.number}
              </h2>

              <p className="mt-3">
                {item.title}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;
