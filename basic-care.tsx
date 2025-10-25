export default function BasicCare() {
  const items = [
    {
      icon: "🛁",
      title: "Tắm rửa",
      description:
        "Mèo thường tự vệ sinh, nhưng bạn nên tắm cho mèo 4-6 tuần một lần. Sử dụng nước ấm và sản phẩm chuyên dụng cho mèo.",
    },
    {
      icon: "💅",
      title: "Cắt móng",
      description:
        "Cắt móng mèo mỗi 2-3 tuần. Sử dụng kéo cắt móng chuyên dụng và cắt phần trắng của móng, tránh phần hồng.",
    },
    {
      icon: "🪥",
      title: "Chải lông",
      description:
        "Chải lông mèo 3-4 lần mỗi tuần để giảm rụng lông và ngăn ngừa búi lông. Mèo lông dài cần chải thường xuyên hơn.",
    },
    {
      icon: "👂",
      title: "Vệ sinh tai",
      description: "Kiểm tra tai mèo hàng tuần. Nếu thấy bẩn, dùng khăn ẩm nhẹ nhàng lau sạch phần ngoài của tai.",
    },
  ]

  return (
    <section id="basic-care" className="py-20 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Chăm sóc cơ bản</h2>
          <p className="text-xl text-gray-600">Những điều cần biết để giữ mèo sạch sẽ và khỏe mạnh</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-pink-50 to-white p-8 rounded-2xl border border-pink-100 hover:shadow-lg transition"
            >
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
