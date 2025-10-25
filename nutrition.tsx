export default function Nutrition() {
  const tips = [
    "Cho mèo ăn 2 lần mỗi ngày (sáng và tối)",
    "Mèo cần protein cao - chọn thức ăn có 30-40% protein",
    "Cung cấp nước sạch mỗi ngày, ít nhất 1 cốc mỗi ngày",
    "Tránh thực phẩm độc hại: chocolate, hành, tỏi, nho",
    "Kiểm tra cân nặng định kỳ để tránh béo phì",
    "Chọn thức ăn phù hợp với tuổi mèo (mèo con, trưởng thành, già)",
  ]

  return (
    <section id="nutrition" className="py-20 md:py-32 bg-gradient-to-br from-pink-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Dinh dưỡng cho mèo</h2>
            <div className="space-y-4">
              {tips.map((tip, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className="w-6 h-6 bg-pink-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-96">
            <img
              src="/cat-eating-healthy-food.jpg"
              alt="Mèo ăn uống"
              className="w-full h-full object-cover rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
