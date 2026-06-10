import type { ResultsPayload, SkuOption } from '../types'

interface Props {
  payload: ResultsPayload
  onSelect: (option: SkuOption) => void
}

function formatPrice(price: number): string {
  return price.toLocaleString('vi-VN') + 'đ'
}

export default function ResultsCard({ payload, onSelect }: Props) {
  return (
    <div className="mt-2 space-y-3 w-full max-w-lg">
      <p className="text-sm text-gray-600">{payload.message}</p>
      {payload.options.map(option => (
        <div
          key={option.sku_id}
          className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md hover:border-brand-500 transition-all cursor-pointer"
          onClick={() => onSelect(option)}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900 truncate">{option.title}</p>
              <p className="text-sm text-gray-500 mt-0.5">{option.subtitle}</p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {option.highlights.map((h, i) => (
                  <span
                    key={i}
                    className="inline-block text-xs bg-brand-50 text-brand-700 px-2 py-0.5 rounded-full border border-brand-100"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="text-lg font-bold text-brand-600">{formatPrice(option.price)}</p>
              <p className="text-xs text-gray-400">/người</p>
              <button
                className="mt-2 text-xs bg-brand-600 text-white px-3 py-1.5 rounded-lg hover:bg-brand-700 transition-colors"
                onClick={e => { e.stopPropagation(); onSelect(option) }}
              >
                Chọn
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
