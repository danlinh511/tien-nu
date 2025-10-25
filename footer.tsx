export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-pink-400 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">🐱</span>
              </div>
              <span className="font-bold text-lg">Mèo Yêu</span>
            </div>
            <p className="text-gray-400">Hướng dẫn chăm sóc mèo cho người mới bắt đầu</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Liên kết nhanh</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#basic-care" className="hover:text-pink-400 transition">
                  Chăm sóc cơ bản
                </a>
              </li>
              <li>
                <a href="#nutrition" className="hover:text-pink-400 transition">
                  Dinh dưỡng
                </a>
              </li>
              <li>
                <a href="#health" className="hover:text-pink-400 transition">
                  Sức khỏe
                </a>
              </li>
              <li>
                <a href="#behavior" className="hover:text-pink-400 transition">
                  Hành vi
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Liên hệ</h4>
            <p className="text-gray-400 mb-2">Email: hello@meoyeu.com</p>
            <p className="text-gray-400">Điện thoại: 1900-xxxx</p>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Mèo Yêu. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  )
}
