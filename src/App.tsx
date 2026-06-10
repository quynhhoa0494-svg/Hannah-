import Chat from './components/Chat'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
            <span className="text-white font-bold text-sm">H</span>
          </div>
          <div>
            <h1 className="font-semibold text-gray-900 text-sm leading-tight">Hannah</h1>
            <p className="text-xs text-green-500 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
              Trợ lý du lịch AI
            </p>
          </div>
          <div className="ml-auto">
            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">TravelVN</span>
          </div>
        </div>
      </header>

      {/* Chat area */}
      <main className="flex-1 flex flex-col max-w-2xl w-full mx-auto" style={{ height: 'calc(100vh - 64px)' }}>
        <Chat />
      </main>
    </div>
  )
}
