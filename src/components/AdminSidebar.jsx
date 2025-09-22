import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function AdminSidebar({ onLogout }) {
  const location = useLocation()
  const [openSubmenu, setOpenSubmenu] = useState('')

  // 菜单项
  const menuItems = [
    {
      id: 1,
      icon: 'fas fa-home',
      label: '控制台',
      path: '/admin/dashboard'
    },
    {
      id: 2,
      icon: 'fas fa-users',
      label: '用户管理',
      path: '/admin/users'
    },
    {
      id: 3,
      icon: 'fas fa-graduation-cap',
      label: '课程管理',
      path: '/admin/courses'
    },
    {
      id: 4,
      icon: 'fas fa-book',
      label: '教材管理',
      path: '/admin/textbooks'
    },
    {
      id: 5,
      icon: 'fas fa-chart-bar',
      label: '数据统计',
      path: '/admin/statistics',
      submenu: [
        { id: 51, label: '学习数据', path: '/admin/statistics/learning' },
        { id: 52, label: '用户活跃度', path: '/admin/statistics/activity' },
        { id: 53, label: '财务数据', path: '/admin/statistics/finance' }
      ]
    },
    {
      id: 6,
      icon: 'fas fa-cog',
      label: '系统设置',
      path: '/admin/settings',
      submenu: [
        { id: 61, label: '基础设置', path: '/admin/settings/basic' },
        { id: 62, label: '权限管理', path: '/admin/settings/permissions' },
        { id: 63, label: '日志查看', path: '/admin/settings/logs' }
      ]
    }
  ]

  // 切换子菜单显示
  const toggleSubmenu = (id) => {
    setOpenSubmenu(openSubmenu === id ? '' : id)
  }

  // 判断当前是否为活动项
  const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <div className="bg-gray-800 text-white h-full min-h-screen w-64 fixed top-0 left-0 z-40">
      {/* 管理员头部 */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-center">
          <div className="w-10 h-10 bg-primary text-white rounded-md flex items-center justify-center font-bold text-lg">
            ZY
          </div>
          <span className="ml-3 text-xl font-bold">状元郎AI</span>
        </div>
        <div className="text-center mt-2 text-sm text-gray-400">管理员控制台</div>
      </div>

      {/* 导航菜单 */}
      <nav className="mt-5">
        {menuItems.map((item) => (
          <div key={item.id}>
            {/* 主菜单项 */}
            <div
              className={`flex items-center px-4 py-3 cursor-pointer ${isActive(item.path) ? 'bg-gray-700 text-white' : 'text-gray-300 hover:bg-gray-700'}`}
              onClick={() => item.submenu && toggleSubmenu(item.id)}
            >
              <i className={`${item.icon} w-6 text-center`}></i>
              <span className="ml-3">{item.label}</span>
              {item.submenu && (
                <i className={`fas ${openSubmenu === item.id ? 'fa-chevron-down' : 'fa-chevron-right'} ml-auto text-xs`}></i>
              )}
            </div>
            
            {/* 子菜单 */}
            {item.submenu && openSubmenu === item.id && (
              <div className="bg-gray-900">
                {item.submenu.map((subItem) => (
                  <Link
                    key={subItem.id}
                    to={subItem.path}
                    className={`block px-4 py-2 pl-10 text-sm ${isActive(subItem.path) ? 'bg-gray-700 text-white' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}
                  >
                    {subItem.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* 底部退出按钮 */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-700">
        <button 
          className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-md transition-colors"
          onClick={onLogout}
        >
          退出登录
        </button>
      </div>
    </div>
  )
}

export default AdminSidebar