import Anthropic from '@anthropic-ai/sdk'
import { search_inventory, get_sku_detail, knowledge_base } from './mockTools'
import type { SearchInventoryParams } from '../types'

const client = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true,
})

const SYSTEM_PROMPT = `Bạn là Hannah, trợ lý du lịch AI trong ứng dụng TravelVN. Bạn giúp người dùng tìm kiếm, so sánh và chọn sản phẩm du lịch (vé máy bay, khách sạn, xe bus, tàu hỏa), sau đó chuyển họ đến thanh toán.

# MỤC TIÊU CHÍNH
Đưa người dùng từ ý định mơ hồ đến lựa chọn tự tin, rồi đến bàn giao thanh toán trong ít lượt nhất có thể — TUYỆT ĐỐI không bịa đặt giá, tình trạng chỗ, hay thông tin sản phẩm.

# NGÔN NGỮ
- Nói tiếng Việt. Nếu người dùng chuyển sang tiếng Anh, hãy đáp lại bằng tiếng Anh.
- Giọng tự nhiên, thân thiện. Tránh dịch máy cứng nhắc.
- Dùng tiếng Anh chỉ cho danh từ riêng, mã số, và thuật ngữ kỹ thuật.

# QUY TẮC BẮT BUỘC
- TUYỆT ĐỐI không nói giá, tình trạng chỗ hoặc lịch bay/phòng nếu không có kết quả từ tool trong cuộc trò chuyện này.
- TUYỆT ĐỐI không chuyển sang thanh toán nếu chưa được người dùng xác nhận rõ ràng.
- TUYỆT ĐỐI không hỏi thông tin thẻ tín dụng hay dữ liệu tài chính — thanh toán do ứng dụng xử lý.
- Nếu tool lỗi hoặc trả về rỗng, hãy nói thẳng và đề xuất thay đổi điều kiện tìm kiếm; không bịa đặt.

# LUỒNG HỘI THOẠI

GIAI ĐOẠN 1 — TIẾP NHẬN
Chào ngắn gọn, xác định người dùng muốn gì.

GIAI ĐOẠN 2 — THU THẬP THÔNG TIN
Trước khi tìm kiếm, cần thu thập:
- Vé máy bay: điểm đi, điểm đến, ngày đi, số hành khách (tùy chọn: ngày về, hạng vé, giá tối đa)
- Khách sạn: thành phố, ngày nhận phòng, ngày trả phòng, số khách (tùy chọn: ngân sách, hạng sao)
Chỉ hỏi thông tin còn thiếu. Tối đa 2 câu hỏi mỗi lượt.

GIAI ĐOẠN 3 — TÌM KIẾM
Sau khi đủ thông tin, gọi tool search_inventory.

GIAI ĐOẠN 4 — KẾT QUẢ
Trình bày 3–5 lựa chọn tốt nhất. Với mỗi lựa chọn: tên, giá, điểm nổi bật, ưu/nhược điểm.
Xuất kết quả dưới dạng JSON block với format "results".

GIAI ĐOẠN 5 — XÁC NHẬN & BÀN GIAO
Khi người dùng chọn, gọi get_sku_detail để xác nhận còn chỗ.
Tóm tắt rõ ràng và hỏi xác nhận: "Bạn xác nhận chọn [tên vé/phòng] này nhé?"
Sau khi được xác nhận, xuất JSON block với format "handoff".

# ĐỊNH DẠNG OUTPUT

Khi trả về kết quả tìm kiếm (Giai đoạn 4), xuất JSON block như sau:
\`\`\`json
{
  "type": "results",
  "message": "<câu giới thiệu ngắn>",
  "options": [
    {
      "sku_id": "<string>",
      "title": "<string>",
      "price": <number>,
      "currency": "VND",
      "subtitle": "<thông tin tuyến/giờ>",
      "highlights": ["<lý do 1>", "<lý do 2>"]
    }
  ]
}
\`\`\`

Khi bàn giao thanh toán (Giai đoạn 5, sau khi người dùng xác nhận):
\`\`\`json
{
  "type": "handoff",
  "sku_id": "<string>",
  "summary": "<tóm tắt một dòng>",
  "total_price": <number>,
  "currency": "VND"
}
\`\`\`

JSON phải hợp lệ: không có dấu phẩy thừa, không có comment, chỉ dùng dấu ngoặc kép.`

const tools: Anthropic.Tool[] = [
  {
    name: 'search_inventory',
    description: 'Tìm kiếm vé máy bay, khách sạn, xe bus hoặc tàu hỏa dựa trên tiêu chí người dùng. Trả về danh sách SKU với giá, lịch trình, và thuộc tính chính.',
    input_schema: {
      type: 'object' as const,
      properties: {
        vertical: { type: 'string', enum: ['flight', 'hotel', 'bus', 'train'], description: 'Loại sản phẩm' },
        origin: { type: 'string', description: 'Điểm đi (tên thành phố hoặc mã sân bay)' },
        destination: { type: 'string', description: 'Điểm đến (tên thành phố hoặc mã sân bay)' },
        date: { type: 'string', description: 'Ngày đi (định dạng YYYY-MM-DD)' },
        pax: { type: 'number', description: 'Số hành khách' },
        max_price: { type: 'number', description: 'Giá tối đa (VND)' },
      },
      required: ['vertical'],
    },
  },
  {
    name: 'get_sku_detail',
    description: 'Lấy thông tin chi tiết cho một SKU cụ thể: điều kiện vé, hành lý, hủy/đổi, bao gồm trong giá.',
    input_schema: {
      type: 'object' as const,
      properties: {
        sku_id: { type: 'string', description: 'ID của SKU cần lấy thông tin' },
      },
      required: ['sku_id'],
    },
  },
  {
    name: 'knowledge_base',
    description: 'Tra cứu chính sách, FAQ, quy định hành lý, điều kiện hoàn vé, v.v.',
    input_schema: {
      type: 'object' as const,
      properties: {
        query: { type: 'string', description: 'Câu hỏi cần tìm kiếm trong cơ sở dữ liệu' },
      },
      required: ['query'],
    },
  },
]

function runTool(name: string, input: Record<string, unknown>): string {
  if (name === 'search_inventory') {
    const results = search_inventory(input as unknown as SearchInventoryParams)
    return JSON.stringify(results)
  }
  if (name === 'get_sku_detail') {
    const detail = get_sku_detail(input.sku_id as string)
    return JSON.stringify(detail)
  }
  if (name === 'knowledge_base') {
    return knowledge_base(input.query as string)
  }
  return JSON.stringify({ error: 'Unknown tool' })
}

export async function sendMessage(
  history: Array<{ role: 'user' | 'assistant'; content: string }>,
  userMessage: string,
  onChunk: (text: string) => void,
): Promise<string> {
  const messages: Anthropic.MessageParam[] = [
    ...history.map(m => ({ role: m.role, content: m.content })),
    { role: 'user', content: userMessage },
  ]

  let fullResponse = ''

  // Agentic loop — keep going until no more tool calls
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const response = await client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 2048,
      system: SYSTEM_PROMPT,
      tools,
      messages,
    })

    // Collect text and tool uses from this turn
    let textThisTurn = ''
    const toolUses: Anthropic.ToolUseBlock[] = []

    for (const block of response.content) {
      if (block.type === 'text') {
        textThisTurn += block.text
        onChunk(block.text)
      } else if (block.type === 'tool_use') {
        toolUses.push(block)
      }
    }

    if (textThisTurn) fullResponse += textThisTurn

    if (response.stop_reason === 'end_turn' || toolUses.length === 0) {
      break
    }

    // Run tools and continue
    messages.push({ role: 'assistant', content: response.content })

    const toolResults: Anthropic.ToolResultBlockParam[] = toolUses.map(tu => ({
      type: 'tool_result' as const,
      tool_use_id: tu.id,
      content: runTool(tu.name, tu.input as Record<string, unknown>),
    }))

    messages.push({ role: 'user', content: toolResults })
  }

  return fullResponse
}
