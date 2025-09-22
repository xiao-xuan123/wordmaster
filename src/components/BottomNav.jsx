import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function BottomNav() {
  const location = useLocation()

  // 底部导航项
  const navItems = [
    {
      id: 1,
      icon: 'fas fa-home',
      label: '首页',
      path: '/'
    },
    {
      id: 2,
      icon: 'fas fa-clipboard-list',
      label: '训练记录',
      path: '/training-records'
    },
    {
      id: 3,
      icon: 'fas fa-calendar-check',
      label: '抗遗忘',
      path: '/forgetting-prevention'
    },
    {
      id: 4,
      icon: 'fas fa-user',
      label: '个人中心',
      path: '/personal-center'
    }
  ]

  // 判断当前是否为活动项
  const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden z-50">
      <div className="flex justify-around">
        {navItems.map((item) => (
          <Link
            key={item.id}
            to={item.path}
            className={`flex flex-col items-center justify-center py-2 px-3 ${isActive(item.path) ? 'text-primary' : 'text-gray-500'}`}
          >
            <i className={`${item.icon} text-xl mb-1`}></i>
            <span className="text-xs">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  )
}

export default BottomNav