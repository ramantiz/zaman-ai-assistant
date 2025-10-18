'use client'

import { useState } from 'react'
import Chat from '@/components/Chat'
import Dashboard from '@/components/Dashboard'
import Header from '@/components/Header'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'chat' | 'dashboard'>('chat')
  const [userId] = useState('00000000-0000-0000-0000-000000000001') // Demo user

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="container mx-auto px-4 py-6">
        {activeTab === 'chat' ? (
          <Chat userId={userId} />
        ) : (
          <Dashboard userId={userId} />
        )}
      </main>
      
      <footer className="text-center py-4 text-sm text-gray-600">
        <p>🕌 Zaman AI Banking Assistant • HackNU 2025 • Shariah-Compliant Financial Guidance</p>
      </footer>
    </div>
  )
}

