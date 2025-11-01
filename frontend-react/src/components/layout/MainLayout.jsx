import React from 'react'
import Sidebar from './Sidebar'

export default function MainLayout({ children, title }){
  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-64 p-0">
        <Sidebar />
      </aside>
      <div className="flex-1 p-6">
        <div className="container mx-auto">
          {title && <h1 className="text-3xl font-bold text-gray-800 mb-6">{title}</h1>}
          {children}
        </div>
      </div>
    </div>
  )
}
