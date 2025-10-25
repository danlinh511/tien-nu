export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-pink-50 via-white to-pink-50 py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 right-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Chăm sóc mèo <span className="text-pink-500">dễ dàng</span> cho người mới
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Hướng dẫn chi tiết, dễ hiểu về cách chăm sóc mèo cưng của bạn. Từ dinh dưỡng, vệ sinh đến sức khỏe - tất
              cả những gì bạn cần biết.
            </p>
            <button className="bg-pink-400 hover:bg-pink-500 text-white px-8 py-3 rounded-full font-semibold transition transform hover:scale-105">
              Bắt đầu học ngay
            </button>
          </div>
          <div className="relative h-96 md:h-full">
            <img
              src="/cute-cat-sitting-peacefully.jpg"
              alt="Mèo dễ thương"
              className="w-full h-full object-cover rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
