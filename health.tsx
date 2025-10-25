export default function Health() {
  const checkups = [
    {
      title: "Tiêm chủng",
      description: "Mèo con cần tiêm chủng từ 6-16 tuần tuổi. Mèo trưởng thành cần tiêm nhắc lại hàng năm.",
    },
    {
      title: "Khám sức khỏe định kỳ",
      description: "Đưa mèo đi khám nha sĩ thú y 1-2 lần mỗi năm để phát hiện sớm các bệnh.",
    },
    {
      title: "Kiểm tra nha khoa",
      description: "Vệ sinh răng mèo định kỳ để tránh bệnh nha khoa. Có thể dùng kem đánh răng chuyên dụng cho mèo.",
    },
    {
      title: "Phòng chống ký sinh trùng",
      description: "Sử dụng thuốc phòng chống bọ chét, giun sán theo hướng dẫn của thú y.",
    },
  ]

  return (
    <section id="health" className="py-20 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Sức khỏe mèo</h2>
          <p className="text-xl text-gray-600">Những bước quan trọng để giữ mèo khỏe mạnh</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {checkups.map((item, index) => (
            <div
              key={index}
              className="bg-white border-2 border-pink-200 p-8 rounded-2xl hover:border-pink-400 transition"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-pink-100 to-pink-50 p-8 rounded-2xl border border-pink-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">⚠️ Dấu hiệu cảnh báo</h3>
          <p className="text-gray-700 leading-relaxed">
            Nếu mèo của bạn có các triệu chứng sau, hãy đưa đến bác sĩ thú y ngay: ăn uống bất thường, nôn mửa, tiêu
            chảy, khó thở, hoặc thay đổi hành vi đột ngột.
          </p>
        </div>
      </div>
    </section>
  )
}
