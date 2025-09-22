import { useState, useEffect } from 'react'

function AdminDashboardPage() {
  // 模拟数据
  const [dashboardData, setDashboardData] = useState({
    totalUsers: 0,
    activeUsers: 0,
    totalCourses: 0,
    learningHours: 0
  })

  // 页面加载状态
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // 模拟API请求获取仪表盘数据
    const fetchDashboardData = async () => {
      try {
        // 模拟网络延迟
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // 模拟数据
        setDashboardData({
          totalUsers: 1284,
          activeUsers: 356,
          totalCourses: 42,
          learningHours: 5240
        })
      } catch (error) {
        console.error('获取仪表盘数据失败:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  // 仪表盘卡片组件
  const DashboardCard = ({ title, value, icon, colorClass }) => (
    <div className={`bg-white rounded-lg shadow-lg p-6 border-l-4 ${colorClass} transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <h3 className="text-2xl font-bold mt-1">{isLoading ? '加载中...' : value}</h3>
        </div>
        <div className={`p-3 rounded-full ${colorClass.replace('border', 'bg').replace('-500', '-100')}`}>
          <i className={`${icon} text-xl ${colorClass.replace('border', 'text')}`}></i>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 页面标题 */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900">管理员控制台</h1>
        </div>
      </div>

      {/* 主要内容 */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* 欢迎消息 */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800">欢迎回来，管理员</h2>
          <p className="text-gray-600 mt-2">这是平台的最新运营数据概览</p>
        </div>

        {/* 数据卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <DashboardCard 
            title="总用户数" 
            value={dashboardData.totalUsers.toLocaleString()} 
            icon="fas fa-users" 
            colorClass="border-primary"
          />
          <DashboardCard 
            title="今日活跃用户" 
            value={dashboardData.activeUsers.toLocaleString()} 
            icon="fas fa-user-check" 
            colorClass="border-secondary"
          />
          <DashboardCard 
            title="课程总数" 
            value={dashboardData.totalCourses} 
            icon="fas fa-book-open" 
            colorClass="border-green-500"
          />
          <DashboardCard 
            title="总学习时长(小时)" 
            value={dashboardData.learningHours.toLocaleString()} 
            icon="fas fa-clock" 
            colorClass="border-purple-500"
          />
        </div>

        {/* 最近活动区域 */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">最近活动</h3>
          {isLoading ? (
            // 加载动画
            <div className="space-y-4">
              {[...Array(3)].map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="h-10 bg-gray-200 rounded mb-2"></div>
                  <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
                </div>
              ))}
            </div>
          ) : (
            // 模拟活动列表
            <div className="space-y-4">
              <div className="p-4 border border-gray-100 rounded-md hover:bg-gray-50 transition-colors">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium text-gray-900">张三完成了中级英语课程</h4>
                    <p className="text-sm text-gray-500 mt-1">10分钟前</p>
                  </div>
                  <span className="text-xs font-medium bg-green-100 text-green-800 px-2.5 py-0.5 rounded">完成</span>
                </div>
              </div>
              <div className="p-4 border border-gray-100 rounded-md hover:bg-gray-50 transition-colors">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium text-gray-900">李四注册了新账号</h4>
                    <p className="text-sm text-gray-500 mt-1">35分钟前</p>
                  </div>
                  <span className="text-xs font-medium bg-blue-100 text-blue-800 px-2.5 py-0.5 rounded">注册</span>
                </div>
              </div>
              <div className="p-4 border border-gray-100 rounded-md hover:bg-gray-50 transition-colors">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium text-gray-900">王五购买了高级会员</h4>
                    <p className="text-sm text-gray-500 mt-1">2小时前</p>
                  </div>
                  <span className="text-xs font-medium bg-purple-100 text-purple-800 px-2.5 py-0.5 rounded">购买</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default AdminDashboardPage