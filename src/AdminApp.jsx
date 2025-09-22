import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

// 管理员页面组件
import AdminLoginPage from './pages/AdminLoginPage.jsx'
import AdminDashboardPage from './pages/AdminDashboardPage.jsx'

// 管理员组件
import AdminSidebar from './components/AdminSidebar.jsx'

function AdminApp() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState('user') // 'user', 'trainer', 'admin'
  const [currentPath, setCurrentPath] = useState('')

  // 监听路由变化
  useEffect(() => {
    const handlePathChange = () => {
      setCurrentPath(window.location.pathname)
    }

    // 初始设置
    handlePathChange()
    
    // 添加事件监听器
    window.addEventListener('popstate', handlePathChange)
    
    return () => {
      window.removeEventListener('popstate', handlePathChange)
    }
  }, [])

  // 检查用户是否已登录
  useEffect(() => {
    const token = localStorage.getItem('token')
    const role = localStorage.getItem('role')
    if (token && role === 'admin') {
      setIsLoggedIn(true)
      setUserRole(role)
    }
  }, [])

  // 登录处理函数
  const handleLogin = (role) => {
    if (role === 'admin') {
      setIsLoggedIn(true)
      setUserRole(role)
      localStorage.setItem('token', 'dummy-token')
      localStorage.setItem('role', role)
    }
  }

  // 登出处理函数
  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserRole('user')
    localStorage.removeItem('token')
    localStorage.removeItem('role')
  }

  // 判断是否为登录页面
  const isLoginPage = currentPath === '/admin/login'
  
  // 判断是否为管理员页面
  const isAdminPage = currentPath.startsWith('/admin/')

  return (
    <div className="min-h-screen flex flex-col">
      {/* 管理员登录页面 */}
      {isLoginPage ? (
        <Routes>
          <Route path="/admin/login" element={<AdminLoginPage onLogin={handleLogin} />} />
          {/* 管理员应用中其他任何路径都重定向到管理员登录 */}
          <Route path="*" element={<Navigate to="/admin/login" replace />} />
        </Routes>
      ) : (
        // 已登录的管理员界面
        isLoggedIn && userRole === 'admin' ? (
          <div className="flex flex-1">
            <AdminSidebar onLogout={handleLogout} />
            <div className="flex-1 p-4">
              <Routes>
                {/* 管理员登录后可以访问的页面 */}
                <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
                {/* 其他管理员页面路由占位 */}
                
                {/* 管理员默认页面重定向到控制台 */}
                <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
                
                {/* 未找到的管理员页面重定向到控制台 */}
                <Route path="/admin/*" element={<Navigate to="/admin/dashboard" replace />} />
              </Routes>
            </div>
          </div>
        ) : (
          // 未登录的管理员尝试访问其他页面时重定向到登录
          <Navigate to="/admin/login" replace />
        )
      )}
    </div>
  )
}

export default AdminApp