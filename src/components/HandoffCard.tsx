import type { HandoffPayload } from '../types'

interface Props {
  payload: HandoffPayload
}

function formatPrice(price: number): string {
  return price.toLocaleString('vi-VN') + 'đ'
}

export default function HandoffCard({ payload }: Props) {
  return (
    <div className="mt-2 bg-gradient-to-br from-brand-600 to-brand-800 text-white rounded-xl p-5 shadow-lg max-w-sm">
      <div className="flex items-center gap-2 mb-3">
        <svg className="w-5 h-5 text-green-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span className="font-semibold text-green-200 text-sm">Đã xác nhận lựa chọn</span>
      </div>
      <p className="text-white font-medium leading-snug">{payload.summary}</p>
      <div className="mt-3 pt-3 border-t border-white/20 flex items-center justify-between">
        <div>
          <p className="text-xs text-brand-200">Tổng thanh toán</p>
          <p className="text-2xl font-bold">{formatPrice(payload.total_price)}</p>
        </div>
        <button
          className="bg-white text-brand-700 font-semibold px-4 py-2 rounded-lg hover:bg-brand-50 transition-colors text-sm"
          onClick={() => alert('Chuyển đến trang thanh toán...\n(Tích hợp checkout thực tế ở đây)')}
        >
          Thanh toán
        </button>
      </div>
    </div>
  )
}
