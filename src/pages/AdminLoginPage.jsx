import { useState, useEffect } from 'react'

function AdminLoginPage({ onLogin }) {
  // 页面加载动画状态
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])
  const [account, setAccount] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    
    // 表单验证
    if (!account || !password) {
      setError('请输入账号和密码')
      return
    }

    // 模拟登录成功
    onLogin('admin')
    // 管理员登录后跳转到管理员控制台
    window.location.href = '/admin/dashboard'
  }

  const handleForgotPassword = () => {
    // 忘记密码逻辑
    alert('管理员密码重置请联系超级管理员')
  }

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center px-4 gradient-bg transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* 顶部装饰条 */}
      <div className="fixed top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-secondary"></div>
      
      <div className="w-full max-w-md">
        {/* 登录表单卡片 */}
        <div className="card p-8 card-highlight transform transition-all duration-500 ease-out opacity-0" style={{ animationDelay: '200ms', animationFillMode: 'forwards', animationName: 'fadeInUp' }}>
          {/* 标题 */}
          <h1 className="text-3xl font-bold text-center mb-8 text-primary">
            管理员<span className="text-secondary">登录</span>
          </h1>
          
          {/* 标题下方分隔线 */}
          <div className="w-full h-1 mb-8 bg-gradient-to-r from-primary to-secondary rounded"></div>
          
          {/* 错误提示 */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-500 rounded-md">
              {error}
            </div>
          )}

          {/* 登录表单 */}
          <form onSubmit={handleLogin}>
            {/* 账号输入 */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-2 font-medium" htmlFor="account">
                管理员账号
              </label>
              <input
                type="text"
                id="account"
                className="input-field"
                placeholder="请输入管理员账号"
                value={account}
                onChange={(e) => setAccount(e.target.value)}
              />
            </div>

            {/* 密码输入 */}
            <div className="mb-4">
              <div className="flex justify-between mb-2">
                <label className="block text-gray-700 font-medium" htmlFor="password">
                  密码
                </label>
                <button
                  type="button"
                  className="text-secondary hover:text-secondary-dark hover:underline text-sm font-medium"
                  onClick={handleForgotPassword}
                >
                  忘记密码？
                </button>
              </div>
              <input
                type="password"
                id="password"
                className="input-field"
                placeholder="请输入密码"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* 记住账号 */}
            <div className="mb-6">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-primary rounded border-gray-300 focus:ring-primary"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span className="ml-2 text-sm text-gray-600">记住账号</span>
              </label>
            </div>

            {/* 登录按钮 */}
            <button
              type="submit"
              className="w-full btn-gradient text-white py-3 px-6 rounded-md hover:shadow-lg transition-all duration-300 font-medium text-lg"
            >
              <span className="relative inline-block px-2 py-1">
                <span className="absolute inset-0 bg-primary/10 rounded-md blur-sm"></span>
                <span className="relative">管理员登录</span>
              </span>
            </button>
          </form>

          {/* 返回用户登录 */}
          <div className="mt-6 text-center">
            <a
              href="/login"
              className="text-secondary hover:text-secondary-dark hover:underline font-medium"
            >
              返回用户登录
            </a>
          </div>
        </div>

        {/* 底部版权信息 */}
        <div className="mt-8 text-center text-sm text-gray-600 font-medium">
          © 2023 状元郎<span className="text-secondary">AI</span> 英语训练平台 版权所有
        </div>
        
        {/* 底部装饰条 */}
        <div className="fixed bottom-0 left-0 w-full h-2 bg-gradient-to-r from-secondary to-primary"></div>
      </div>
    </div>
  )
}

export default AdminLoginPage