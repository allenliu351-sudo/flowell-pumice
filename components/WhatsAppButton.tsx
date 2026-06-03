export default function WhatsAppButton() {
    return (
      <a
        href="https://wa.me/8615810196898"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 group"
      >
        <div className="flex items-center gap-3">
  
          <div className="bg-white text-black px-4 py-2 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition duration-300">
            <p className="text-sm font-semibold">
              Need Help?
            </p>
            <p className="text-xs text-gray-600">
              Chat with us
            </p>
          </div>
  
          <div className="bg-green-500 hover:bg-green-600 transition-all duration-300 w-16 h-16 rounded-full flex items-center justify-center shadow-xl text-white text-3xl">
            🟢
          </div>
  
        </div>
      </a>
    )
  }