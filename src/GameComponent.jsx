export default function GameComponent() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-400 to-blue-200 p-4">
      <div className="relative w-full max-w-3xl h-[500px] bg-gray-700 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
        {/* Road */}
        <div className="absolute inset-0 bg-gray-800">
          <div className="absolute left-1/2 top-0 h-full w-2 bg-yellow-300 -translate-x-1/2"></div>
        </div>

        {/* Truck */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <div className="w-40 h-20 bg-red-600 rounded-xl shadow-lg relative">
            <div className="absolute -left-10 top-5 w-12 h-12 bg-red-500 rounded-lg"></div>
            <div className="absolute bottom-[-12px] left-4 w-8 h-8 bg-black rounded-full"></div>
            <div className="absolute bottom-[-12px] right-4 w-8 h-8 bg-black rounded-full"></div>
            <div className="absolute bottom-[-12px] left-24 w-8 h-8 bg-black rounded-full"></div>
          </div>
        </div>

        {/* Trees */}
        <div className="absolute left-5 top-10 text-5xl">🌲</div>
        <div className="absolute right-5 top-24 text-5xl">🌲</div>
        <div className="absolute left-8 bottom-28 text-5xl">🌲</div>
        <div className="absolute right-10 bottom-40 text-5xl">🌲</div>
      </div>

      <div className="mt-8 flex gap-4">
        <button className="px-6 py-3 bg-blue-600 rounded-2xl text-lg shadow-lg hover:scale-105 transition text-white font-semibold">
          Start Game
        </button>
        <button className="px-6 py-3 bg-red-600 rounded-2xl text-lg shadow-lg hover:scale-105 transition text-white font-semibold">
          Reset
        </button>
      </div>
    </div>
  );
}
