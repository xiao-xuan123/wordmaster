import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()
  const [isLoggedIn, setIsLoggedIn] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  // 根据路由路径设置活动菜单项
  const getActiveClass = (path) => {
    return location.pathname === path ? 'text-primary border-primary' : 'text-gray-500 hover:text-gray-700 hover:border-gray-300'
  }

  // 退出登录
  const handleLogout = () => {
    // 实际项目中这里应该清除登录状态
    setIsLoggedIn(false)
    // 重定向到登录页
    window.location.href = '/login'
  }

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <div className="w-8 h-8 bg-primary text-white rounded-md flex items-center justify-center font-bold text-lg">
                ZY
              </div>
              <span className="ml-2 text-lg font-bold text-gray-900">状元郎AI</span>
            </Link>
            
            {/* 导航菜单 - 仅在桌面显示 */}
            {isLoggedIn && !isAdmin && (
              <nav className="hidden md:ml-10 md:flex md:space-x-8">
                <Link
                  to="/"
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${getActiveClass('/')}`}
                >
                  首页
                </Link>
                <Link
                  to="/training-records"
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${getActiveClass('/training-records')}`}
                >
                  训练记录
                </Link>
                <Link
                  to="/forgetting-prevention"
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${getActiveClass('/forgetting-prevention')}`}
                >
                  抗遗忘计划
                </Link>
                <Link
                  to="/personal-center"
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${getActiveClass('/personal-center')}`}
                >
                  个人中心
                </Link>
              </nav>
            )}
          </div>
          
          {/* 右侧操作区 */}
          <div className="flex items-center">
            {/* 搜索框 - 仅在桌面显示 */}
            <div className="hidden md:flex items-center mr-4">
              <div className="relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fas fa-search text-gray-400"></i>
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-1.5 border border-gray-300 rounded-md focus:ring-primary focus:border-primary sm:text-sm"
                  placeholder="搜索单词、课程..."
                />
              </div>
            </div>
            
            {/* 消息通知 */}
            {isLoggedIn && (
              <button className="p-2 rounded-full text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
                <span className="relative">
                  <i className="fas fa-bell"></i>
                  <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
                </span>
              </button>
            )}
            
            {/* 用户头像/登录按钮 */}
            {isLoggedIn ? (
              <div className="ml-4 flex items-center md:ml-6">
                <div className="relative">
                  <button className="flex text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                    <img
                      className="h-8 w-8 rounded-full object-cover"
                      src="https://picsum.photos/150/150"
                      alt="User avatar"
                    />
                  </button>
                </div>
                <button 
                  onClick={handleLogout}
                  className="ml-2 text-sm text-gray-500 hover:text-gray-700"
                >
                  退出
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              >
                登录
              </Link>
            )}
            
            {/* 移动端菜单按钮 */}
            <div className="md:hidden ml-4">
              <button className="p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
                <i className="fas fa-bars"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar