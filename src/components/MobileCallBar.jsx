function MobileCallBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 md:hidden z-50 bg-red-600 shadow-2xl">
      <div className="grid grid-cols-2">

        <a
          href="tel:9976091781"
          className="text-center py-4 text-white font-bold border-r border-red-500"
        >
          📞 Call Now
        </a>

        <a
          href="https://wa.me/919976091781"
          target="_blank"
          rel="noreferrer"
          className="text-center py-4 text-white font-bold bg-green-600"
        >
          💬 WhatsApp
        </a>

      </div>
    </div>
  );
}

export default MobileCallBar;