import type { SearchInventoryParams, SkuDetail, SkuOption } from '../types'

const FLIGHT_INVENTORY: Record<string, SkuOption[]> = {
  'HAN-SGN': [
    {
      sku_id: 'VJ-101-HAN-SGN',
      title: 'VietJet Air VJ101',
      price: 890000,
      currency: 'VND',
      subtitle: 'HAN → SGN | 06:00 – 08:15 | 2h15m',
      highlights: ['Giá rẻ nhất', 'Bay sáng sớm, đến sớm'],
    },
    {
      sku_id: 'VN-211-HAN-SGN',
      title: 'Vietnam Airlines VN211',
      price: 1450000,
      currency: 'VND',
      subtitle: 'HAN → SGN | 09:30 – 11:45 | 2h15m',
      highlights: ['Hành lý 23kg miễn phí', 'Suất ăn trên máy bay'],
    },
    {
      sku_id: 'QH-201-HAN-SGN',
      title: 'Bamboo Airways QH201',
      price: 1150000,
      currency: 'VND',
      subtitle: 'HAN → SGN | 14:00 – 16:10 | 2h10m',
      highlights: ['Tỷ lệ đúng giờ cao', 'Hành lý 20kg miễn phí'],
    },
    {
      sku_id: 'VJ-105-HAN-SGN',
      title: 'VietJet Air VJ105',
      price: 970000,
      currency: 'VND',
      subtitle: 'HAN → SGN | 19:30 – 21:45 | 2h15m',
      highlights: ['Bay tối, tiết kiệm ngày', 'Giá tốt'],
    },
  ],
  'SGN-HAN': [
    {
      sku_id: 'VN-212-SGN-HAN',
      title: 'Vietnam Airlines VN212',
      price: 1380000,
      currency: 'VND',
      subtitle: 'SGN → HAN | 07:00 – 09:15 | 2h15m',
      highlights: ['Hành lý 23kg', 'Suất ăn sáng'],
    },
    {
      sku_id: 'VJ-102-SGN-HAN',
      title: 'VietJet Air VJ102',
      price: 820000,
      currency: 'VND',
      subtitle: 'SGN → HAN | 11:00 – 13:20 | 2h20m',
      highlights: ['Giá rẻ nhất ngày', 'Phổ biến'],
    },
    {
      sku_id: 'QH-202-SGN-HAN',
      title: 'Bamboo Airways QH202',
      price: 1090000,
      currency: 'VND',
      subtitle: 'SGN → HAN | 16:30 – 18:45 | 2h15m',
      highlights: ['Bay chiều, linh hoạt buổi sáng', 'Hành lý 20kg'],
    },
  ],
  'SGN-DAD': [
    {
      sku_id: 'VJ-301-SGN-DAD',
      title: 'VietJet Air VJ301',
      price: 650000,
      currency: 'VND',
      subtitle: 'SGN → DAD | 08:00 – 09:20 | 1h20m',
      highlights: ['Giá siêu rẻ', 'Bay nhanh'],
    },
    {
      sku_id: 'VN-531-SGN-DAD',
      title: 'Vietnam Airlines VN531',
      price: 980000,
      currency: 'VND',
      subtitle: 'SGN → DAD | 12:00 – 13:15 | 1h15m',
      highlights: ['Hành lý 23kg', 'Suất ăn trưa'],
    },
  ],
  'HAN-DAD': [
    {
      sku_id: 'VN-551-HAN-DAD',
      title: 'Vietnam Airlines VN551',
      price: 890000,
      currency: 'VND',
      subtitle: 'HAN → DAD | 07:00 – 08:20 | 1h20m',
      highlights: ['Khởi hành sớm', 'Hành lý 23kg'],
    },
    {
      sku_id: 'VJ-401-HAN-DAD',
      title: 'VietJet Air VJ401',
      price: 590000,
      currency: 'VND',
      subtitle: 'HAN → DAD | 15:00 – 16:25 | 1h25m',
      highlights: ['Giá rẻ nhất tuyến', 'Bay chiều'],
    },
  ],
}

const HOTEL_INVENTORY: Record<string, SkuOption[]> = {
  'HAN': [
    {
      sku_id: 'HTL-HAN-001',
      title: 'Hanoi La Siesta Premium',
      price: 1200000,
      currency: 'VND',
      subtitle: 'Hoàn Kiếm, Hà Nội | 4 sao | 2 khách',
      highlights: ['Gần Hồ Hoàn Kiếm', 'Bữa sáng miễn phí'],
    },
    {
      sku_id: 'HTL-HAN-002',
      title: 'Mövenpick Hotel Hanoi',
      price: 2100000,
      currency: 'VND',
      subtitle: 'Ba Đình, Hà Nội | 5 sao | 2 khách',
      highlights: ['Hồ bơi & spa', 'Phòng rộng 45m²'],
    },
    {
      sku_id: 'HTL-HAN-003',
      title: 'Hanoi Boutique Hotel',
      price: 650000,
      currency: 'VND',
      subtitle: 'Hoàn Kiếm, Hà Nội | 3 sao | 2 khách',
      highlights: ['Giá tốt nhất khu vực', 'Vị trí trung tâm'],
    },
  ],
  'SGN': [
    {
      sku_id: 'HTL-SGN-001',
      title: 'Liberty Central Saigon Citypoint',
      price: 1450000,
      currency: 'VND',
      subtitle: 'Quận 1, TP.HCM | 4 sao | 2 khách',
      highlights: ['Trung tâm Q1', 'Hồ bơi tầng thượng'],
    },
    {
      sku_id: 'HTL-SGN-002',
      title: 'Park Hyatt Saigon',
      price: 4800000,
      currency: 'VND',
      subtitle: 'Quận 1, TP.HCM | 5 sao | 2 khách',
      highlights: ['Khách sạn hạng sang', 'Dịch vụ 5 sao'],
    },
    {
      sku_id: 'HTL-SGN-003',
      title: 'Saigon Mini Hotel 3',
      price: 480000,
      currency: 'VND',
      subtitle: 'Quận 1, TP.HCM | 2 sao | 2 khách',
      highlights: ['Giá ngân sách', 'Gần bến xe buýt'],
    },
  ],
  'DAD': [
    {
      sku_id: 'HTL-DAD-001',
      title: 'Furama Resort Danang',
      price: 2800000,
      currency: 'VND',
      subtitle: 'Mỹ Khê, Đà Nẵng | 5 sao | 2 khách',
      highlights: ['Resort bãi biển', 'Bãi biển riêng'],
    },
    {
      sku_id: 'HTL-DAD-002',
      title: 'Azura Danang Hotel',
      price: 890000,
      currency: 'VND',
      subtitle: 'Hải Châu, Đà Nẵng | 3 sao | 2 khách',
      highlights: ['Gần cầu Rồng', 'Bữa sáng miễn phí'],
    },
  ],
}

const SKU_DETAILS: Record<string, SkuDetail> = {
  'VJ-101-HAN-SGN': {
    sku_id: 'VJ-101-HAN-SGN',
    title: 'VietJet Air VJ101',
    price: 890000,
    currency: 'VND',
    subtitle: 'HAN → SGN | 06:00 – 08:15 | 2h15m',
    fare_rules: 'Eco fare — không hoàn tiền, đổi vé phí 250.000đ',
    baggage: '7kg xách tay, không hành lý ký gửi (mua thêm)',
    cancellation: 'Không hoàn tiền. Đổi ngày phí 250.000đ + chênh lệch giá.',
    inclusions: ['Ghế ngồi tiêu chuẩn', '7kg hành lý xách tay'],
    availability_status: 'available',
  },
  'VN-211-HAN-SGN': {
    sku_id: 'VN-211-HAN-SGN',
    title: 'Vietnam Airlines VN211',
    price: 1450000,
    currency: 'VND',
    subtitle: 'HAN → SGN | 09:30 – 11:45 | 2h15m',
    fare_rules: 'Eco Flex — hoàn vé trước 24h, phí 10%',
    baggage: '7kg xách tay + 23kg ký gửi miễn phí',
    cancellation: 'Hoàn 90% nếu hủy trước 24 giờ trước giờ bay.',
    inclusions: ['23kg hành lý ký gửi', 'Suất ăn trên chuyến', 'Chọn chỗ ngồi'],
    availability_status: 'available',
  },
  'QH-201-HAN-SGN': {
    sku_id: 'QH-201-HAN-SGN',
    title: 'Bamboo Airways QH201',
    price: 1150000,
    currency: 'VND',
    subtitle: 'HAN → SGN | 14:00 – 16:10 | 2h10m',
    fare_rules: 'Standard — đổi vé phí 200.000đ',
    baggage: '7kg xách tay + 20kg ký gửi miễn phí',
    cancellation: 'Không hoàn tiền. Đổi ngày phí 200.000đ.',
    inclusions: ['20kg hành lý ký gửi', 'Nước uống', 'Chọn chỗ ngồi'],
    availability_status: 'available',
  },
  'VJ-105-HAN-SGN': {
    sku_id: 'VJ-105-HAN-SGN',
    title: 'VietJet Air VJ105',
    price: 970000,
    currency: 'VND',
    subtitle: 'HAN → SGN | 19:30 – 21:45 | 2h15m',
    fare_rules: 'Eco fare — không hoàn tiền',
    baggage: '7kg xách tay, không hành lý ký gửi',
    cancellation: 'Không hoàn tiền, không đổi ngày.',
    inclusions: ['Ghế ngồi tiêu chuẩn', '7kg hành lý xách tay'],
    availability_status: 'limited',
  },
  'HTL-SGN-001': {
    sku_id: 'HTL-SGN-001',
    title: 'Liberty Central Saigon Citypoint',
    price: 1450000,
    currency: 'VND',
    subtitle: 'Quận 1, TP.HCM | 4 sao | 2 khách',
    fare_rules: 'Miễn phí hủy trước 48 giờ',
    baggage: 'N/A',
    cancellation: 'Miễn phí hủy trước 48h. Sau đó mất 1 đêm đầu.',
    inclusions: ['Bữa sáng buffet', 'Hồ bơi', 'WiFi miễn phí', 'Check-in 14:00'],
    availability_status: 'available',
  },
}

function normalizeRoute(origin: string, destination: string): string {
  return `${origin.toUpperCase()}-${destination.toUpperCase()}`
}

function normalizeCity(city: string): string {
  const map: Record<string, string> = {
    'hà nội': 'HAN', 'hanoi': 'HAN', 'ha noi': 'HAN', 'hn': 'HAN',
    'hồ chí minh': 'SGN', 'ho chi minh': 'SGN', 'sài gòn': 'SGN', 'saigon': 'SGN', 'hcm': 'SGN', 'tphcm': 'SGN',
    'đà nẵng': 'DAD', 'da nang': 'DAD', 'danang': 'DAD', 'dn': 'DAD',
  }
  return map[city.toLowerCase()] ?? city.toUpperCase()
}

export function search_inventory(params: SearchInventoryParams): SkuOption[] {
  const { vertical, origin, destination, max_price, pax = 1 } = params

  if (vertical === 'flight' && origin && destination) {
    const route = normalizeRoute(normalizeCity(origin), normalizeCity(destination))
    let results = FLIGHT_INVENTORY[route] ?? []
    if (max_price) results = results.filter(s => s.price <= max_price)
    // multiply price by pax for display
    if (pax > 1) results = results.map(s => ({ ...s, price: s.price * pax, subtitle: s.subtitle + ` | ${pax} hành khách` }))
    return results.slice(0, 5)
  }

  if (vertical === 'hotel' && (destination || origin)) {
    const city = normalizeCity(destination ?? origin ?? '')
    let results = HOTEL_INVENTORY[city] ?? []
    if (max_price) results = results.filter(s => s.price <= max_price)
    return results.slice(0, 4)
  }

  return []
}

export function get_sku_detail(sku_id: string): SkuDetail | null {
  return SKU_DETAILS[sku_id] ?? null
}

export function knowledge_base(query: string): string {
  const q = query.toLowerCase()

  if (q.includes('hành lý') || q.includes('baggage')) {
    return 'Mỗi hãng có chính sách hành lý khác nhau. VietJet Eco: 7kg xách tay, ký gửi mua thêm. Vietnam Airlines Eco: 7kg xách tay + 23kg ký gửi. Bamboo Airways: 7kg + 20kg ký gửi. Vui lòng kiểm tra khi đặt vé.'
  }
  if (q.includes('hoàn') || q.includes('hủy') || q.includes('refund') || q.includes('cancel')) {
    return 'Chính sách hoàn/hủy vé phụ thuộc loại vé. Vé rẻ (Eco) thường không hoàn tiền. Vé linh hoạt (Flex) hoàn được trước 24h với phí nhỏ. Luôn kiểm tra điều kiện vé khi đặt.'
  }
  if (q.includes('check-in') || q.includes('sân bay') || q.includes('giờ')) {
    return 'Nên có mặt tại sân bay ít nhất 2 tiếng trước giờ bay nội địa. Check-in online mở trước 24h. Cổng ra thường đóng 15 phút trước giờ bay.'
  }
  if (q.includes('visa') || q.includes('hộ chiếu')) {
    return 'Đường bay nội địa Việt Nam chỉ cần CMND/CCCD hoặc hộ chiếu hợp lệ. Vui lòng kiểm tra yêu cầu chính thức từ hãng bay cho chuyến quốc tế.'
  }

  return 'Xin lỗi, tôi chưa tìm thấy thông tin phù hợp trong cơ sở dữ liệu. Vui lòng liên hệ hotline hỗ trợ để được tư vấn chi tiết.'
}
