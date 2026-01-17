import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    // Container chính với chiều cao toàn màn hình và màu nền nhẹ
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      
      {/* Thẻ Card trung tâm */}
      <div className="max-w-md w-full bg-white shadow-xl rounded-2xl p-8 text-center border border-slate-100">
        
        {/* Tiêu đề ứng dụng */}
        <h1 className="text-4xl font-extrabold text-cyan-600 mb-2">
          Ehealthycare
        </h1>
        <p className="text-slate-500 mb-8">Hệ thống quản lý chăm sóc sức khỏe</p>

        {/* Section hiển thị đếm số */}
        <div className="bg-slate-100 rounded-xl p-6 mb-6">
          <p className="text-sm text-slate-400 uppercase tracking-widest mb-2 font-semibold">
            Chỉ số sức khỏe
          </p>
          <div className="text-5xl font-mono font-bold text-slate-800 mb-4">
            {count}
          </div>
          
          <button 
            onClick={() => setCount((count) => count + 1)}
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg transition-all active:scale-95 shadow-lg shadow-cyan-200"
          >
            Tăng chỉ số +
          </button>
        </div>

        {/* Ghi chú */}
        <p className="text-sm text-slate-400">
          Chỉnh sửa <code className="bg-slate-800 text-pink-400 px-1 rounded">src/App.tsx</code> để bắt đầu xây dựng dự án.
        </p>
      </div>

      {/* Footer nhỏ */}
      <footer className="mt-10 text-slate-400 text-xs uppercase tracking-tighter">
        Vite + React + Tailwind v4
      </footer>
    </div>
  )
}

export default App