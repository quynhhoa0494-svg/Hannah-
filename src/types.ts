export type Vertical = 'flight' | 'hotel' | 'bus' | 'train'

export interface SkuOption {
  sku_id: string
  title: string
  price: number
  currency: string
  subtitle: string
  highlights: string[]
}

export interface ResultsPayload {
  type: 'results'
  message: string
  options: SkuOption[]
}

export interface HandoffPayload {
  type: 'handoff'
  sku_id: string
  summary: string
  total_price: number
  currency: string
}

export type StructuredPayload = ResultsPayload | HandoffPayload

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  payload?: StructuredPayload
  timestamp: Date
}

export interface SearchInventoryParams {
  vertical: Vertical
  origin?: string
  destination?: string
  date?: string
  pax?: number
  max_price?: number
  filters?: Record<string, string>
}

export interface SkuDetail {
  sku_id: string
  title: string
  price: number
  currency: string
  subtitle: string
  fare_rules: string
  baggage: string
  cancellation: string
  inclusions: string[]
  availability_status: 'available' | 'limited' | 'sold_out'
}
