import { useState, useEffect } from 'react'

function LoginPage({ onLogin }) {
  const [userRole, setUserRole] = useState('user') // 'user' or 'trainer'
  const [account, setAccount] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [error, setError] = useState('')
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // 添加页面加载动画
    setIsLoaded(true)
  }, [])

  const handleRoleChange = (role) => {
    setUserRole(role)
    setError('')
  }

  const handleLogin = (e) => {
    e.preventDefault()
    
    // 表单验证
    if (!account || !password) {
      setError('请输入账号和密码')
      return
    }

    if (!agreeTerms) {
      setError('请阅读并同意用户协议')
      return
    }

    // 模拟登录成功
    onLogin(userRole)
  }

  const handleForgotPassword = () => {
    // 忘记密码逻辑
    alert('忘记密码功能待实现')
  }

  const handleRegister = () => {
    // 注册功能
    alert('注册功能待实现')
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gradient-bg px-4 py-12">
      {/* 装饰元素 - 顶部 */}
      <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-primary-color via-secondary-color to-primary-color"></div>
      
      <div className="w-full max-w-md relative z-10">
        {/* 登录表单卡片 */}
        <div className={`card-highlight p-8 fade-in ${isLoaded ? '' : 'opacity-0'}`} style={{animationDelay: '0.2s'}}>
          {/* 标题 */}
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-6 text-primary-text">
            状元郎<span className="text-secondary-color">AI</span>英语训练平台
          </h1>
          
          {/* 装饰元素 - 标题下方 */}
          <div className="w-24 h-1 bg-gradient-to-r from-primary-color to-secondary-color mx-auto mb-8 rounded-full"></div>
          
          {/* 角色切换选项卡 */}
            <div className="flex mb-8 border-b border-gray-200">
            <button
              className={`flex-1 py-2 font-medium text-center transition-colors ${userRole === 'user' ? 'border-b-2 border-primary text-primary' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => handleRoleChange('user')}
            >
              用户端
            </button>
            <button
              className={`flex-1 py-2 font-medium text-center transition-colors ${userRole === 'trainer' ? 'border-b-2 border-primary text-primary' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => handleRoleChange('trainer')}
            >
              陪练端
            </button>
          </div>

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
              <label className="block text-gray-700 mb-2" htmlFor="account">
                账号
              </label>
              <input
                type="text"
                id="account"
                className="input-field"
                placeholder={userRole === 'user' ? '请输入学员账号' : '请输入陪练账号'}
                value={account}
                onChange={(e) => setAccount(e.target.value)}
              />
            </div>

            {/* 密码输入 */}
            <div className="mb-4">
              <div className="flex justify-between mb-2">
                <label className="block text-gray-700" htmlFor="password">
                  密码
                </label>
                <button
                  type="button"
                  className="text-primary hover:underline text-sm"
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

            {/* 记住账号和同意协议 */}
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
              <label className="flex items-center mt-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-primary rounded border-gray-300 focus:ring-primary"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                />
                <span className="ml-2 text-sm text-gray-600">
                  我已阅读并同意<a href="#" className="text-primary hover:underline">用户协议</a>
                </span>
              </label>
            </div>

            {/* 登录按钮 */}
            <button
              type="submit"
              className="w-full btn-gradient py-2.5 rounded-md transition-all duration-300 text-lg"
            >
              登录
            </button>
          </form>

          {/* 注册入口 */}
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              还没有账号？
              <button
                type="button"
                className="text-primary hover:text-primary-dark hover:underline font-medium ml-1 transition-colors"
                onClick={handleRegister}
              >
                立即注册
              </button>
            </p>
          </div>

          {/* 移除了管理员登录入口，管理员应通过独立URL访问 */}
        </div>

        {/* 底部版权信息 */}
        <div className="mt-8 text-center text-sm text-primary-text/80">
          © 2023 状元郎AI英语训练平台 版权所有
        </div>
        
        {/* 装饰元素 - 底部 */}
        <div className="w-16 h-1 bg-gradient-to-r from-secondary-color to-primary-color mx-auto mt-4 rounded-full"></div>
      </div>
    </div>
  )
}

export default LoginPage