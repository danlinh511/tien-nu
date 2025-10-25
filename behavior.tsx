export default function Behavior() {
  const behaviors = [
    {
      behavior: "Cào móng",
      meaning: "Mèo cào móng để đánh dấu lãnh thổ và giữ móng sắc. Cung cấp cây cào móng để bảo vệ đồ nội thất.",
    },
    {
      behavior: "Gầm gừ",
      meaning: "Gầm gừ là dấu hiệu mèo cảm thấy hạnh phúc và thoải mái. Đôi khi cũng là dấu hiệu đau đớn.",
    },
    {
      behavior: "Cắn nhẹ",
      meaning: "Mèo cắn nhẹ để thể hiện tình cảm. Nếu cắn mạnh, mèo có thể cảm thấy quá kích thích.",
    },
    {
      behavior: "Nằm lăn lóc",
      meaning: "Mèo nằm lăn lóc để thể hiện sự tin tưởng và yêu thích. Đây là lúc tốt để vuốt ve mèo.",
    },
  ]

  return (
    <section id="behavior" className="py-20 md:py-32 bg-gradient-to-br from-pink-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Hiểu hành vi mèo</h2>
          <p className="text-xl text-gray-600">Mèo giao tiếp qua hành vi - hãy học cách hiểu chúng</p>
        </div>

        <div className="space-y-6">
          {behaviors.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl border-l-4 border-pink-400 shadow-md hover:shadow-lg transition"
            >
              <h3 className="text-2xl font-bold text-pink-500 mb-3">{item.behavior}</h3>
              <p className="text-gray-700 leading-relaxed">{item.meaning}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
