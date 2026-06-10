import type { ChatMessage, SkuOption } from '../types'
import ResultsCard from './ResultsCard'
import HandoffCard from './HandoffCard'

interface Props {
  message: ChatMessage
  onSelectOption: (option: SkuOption) => void
}

function extractTextAndPayload(content: string): { text: string; jsonBlock: string | null } {
  const match = content.match(/```json\s*([\s\S]*?)```/)
  if (!match) return { text: content, jsonBlock: null }
  const text = content.replace(/```json\s*[\s\S]*?```/, '').trim()
  return { text, jsonBlock: match[1].trim() }
}

export default function MessageBubble({ message, onSelectOption }: Props) {
  const isUser = message.role === 'user'

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-xs lg:max-w-md bg-brand-600 text-white rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm leading-relaxed shadow-sm">
          {message.content}
        </div>
      </div>
    )
  }

  const { text, jsonBlock } = extractTextAndPayload(message.content)

  let payload = message.payload
  if (!payload && jsonBlock) {
    try {
      payload = JSON.parse(jsonBlock)
    } catch {
      // ignore parse errors
    }
  }

  return (
    <div className="flex justify-start gap-2.5">
      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shrink-0 mt-1">
        <span className="text-white text-xs font-bold">H</span>
      </div>
      <div className="flex-1 max-w-lg">
        {text && (
          <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-2.5 text-sm leading-relaxed text-gray-800 shadow-sm">
            {text}
          </div>
        )}
        {payload?.type === 'results' && (
          <ResultsCard payload={payload} onSelect={onSelectOption} />
        )}
        {payload?.type === 'handoff' && (
          <HandoffCard payload={payload} />
        )}
      </div>
    </div>
  )
}
