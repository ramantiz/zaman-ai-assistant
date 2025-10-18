interface HeaderProps {
  activeTab: 'chat' | 'dashboard'
  setActiveTab: (tab: 'chat' | 'dashboard') => void
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl font-bold">Z</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Zaman Assistant</h1>
              <p className="text-xs text-gray-500">Islamic Banking AI</p>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'chat'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              💬 Chat
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'dashboard'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              📊 Dashboard
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

