import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

// 页面组件
import LoginPage from './pages/LoginPage.jsx'
import HomePage from './pages/HomePage.jsx'
import TrainingRecordPage from './pages/TrainingRecordPage.jsx'
import ForgettingPreventionPage from './pages/ForgettingPreventionPage.jsx'
import PersonalCenterPage from './pages/PersonalCenterPage.jsx'

// 组件
import Navbar from './components/Navbar.jsx'
import BottomNav from './components/BottomNav.jsx'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState('user') // 'user', 'trainer'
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
    if (token) {
      setIsLoggedIn(true)
      setUserRole(role || 'user')
    }
  }, [])

  // 登录处理函数
  const handleLogin = (role) => {
    setIsLoggedIn(true)
    setUserRole(role)
    localStorage.setItem('token', 'dummy-token')
    localStorage.setItem('role', role)
    // 登录成功后重定向到首页
    window.location.href = '/'
  }

  // 登出处理函数
  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserRole('user')
    localStorage.removeItem('token')
    localStorage.removeItem('role')
  }

  // 判断是否为登录页面
  const isLoginPage = currentPath === '/login'

  return (
    <div className="min-h-screen flex flex-col">
      {/* 非登录页面显示导航栏 */}
      {!isLoginPage && userRole !== 'admin' && (
        <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} userRole={userRole} />
      )}
      
      {/* 主内容区域 */}
      <main className="flex-1">
        <Routes>
          {/* 登录页面 */}
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          
          {/* 用户端页面 */}
          <Route path="/" element={isLoggedIn ? <HomePage /> : <Navigate to="/login" replace />} />
          <Route path="/training-records" element={isLoggedIn ? <TrainingRecordPage /> : <Navigate to="/login" replace />} />
          <Route path="/forgetting-prevention" element={isLoggedIn ? <ForgettingPreventionPage /> : <Navigate to="/login" replace />} />
          <Route path="/personal-center" element={isLoggedIn ? <PersonalCenterPage /> : <Navigate to="/login" replace />} />
          
          {/* 所有管理员路径重定向到单独部署的管理员应用 */}
          <Route path="/admin/*" element={<Navigate to="http://localhost:8080/admin/login" replace />} />
          
          {/* 未找到页面重定向到登录 */}
          <Route path="*" element={<Navigate to={isLoggedIn ? "/" : "/login"} replace />} />
        </Routes>
      </main>
      
      {/* 用户端底部导航 */}
      {!isLoginPage && (
        <BottomNav currentPath={currentPath} />
      )}
    </div>
  )
}

export default App