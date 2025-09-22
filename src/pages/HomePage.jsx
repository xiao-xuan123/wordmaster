import { useState } from 'react'
import { Link } from 'react-router-dom'

function HomePage() {
  // 模拟用户数据
  const [userData] = useState({
    name: '张三',
    todayTrainings: 2,
    totalStudyHours: 42.5,
    totalWords: 1250,
    learningStreak: 15,
    recentPlans: [
      {
        id: 1,
        title: '初中英语单词训练',
        time: '今天 15:30-16:30',
        status: 'pending',
        progress: 0
      },
      {
        id: 2,
        title: '英语口语练习',
        time: '明天 14:00-15:00',
        status: 'scheduled',
        progress: 0
      },
      {
        id: 3,
        title: '阅读理解训练',
        time: '昨天 16:00-17:00',
        status: 'completed',
        progress: 100
      }
    ]
  })

  // 获取状态对应的样式和文本
  const getStatusInfo = (status) => {
    switch (status) {
      case 'pending':
        return { className: 'text-yellow-500', text: '训练中' }
      case 'scheduled':
        return { className: 'text-blue-500', text: '已预约' }
      case 'completed':
        return { className: 'text-green-500', text: '已完成' }
      default:
        return { className: 'text-gray-500', text: '未知状态' }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部欢迎区域 */}
      <div className="bg-primary text-white py-6 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold">欢迎回来，{userData.name}！</h1>
          <p className="mt-1 text-primary-light">今日已完成 {userData.todayTrainings} 次训练</p>
        </div>
      </div>

      {/* 主内容区域 */}
      <main className="max-w-5xl mx-auto py-6 px-4">
        {/* 数据统计卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* 累计学习时长 */}
          <div className="card p-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-gray-500 text-sm">累计学习时长</h3>
                <p className="text-2xl font-bold mt-1">{userData.totalStudyHours} 小时</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <i className="fas fa-clock text-primary text-xl"></i>
              </div>
            </div>
            <div className="mt-3 text-xs text-green-500">
              <i className="fas fa-arrow-up"></i> 较上周增长 8.3%
            </div>
          </div>

          {/* 累计学习单词 */}
          <div className="card p-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-gray-500 text-sm">累计学习单词</h3>
                <p className="text-2xl font-bold mt-1">{userData.totalWords} 个</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <i className="fas fa-book text-primary text-xl"></i>
              </div>
            </div>
            <div className="mt-3 text-xs text-green-500">
              <i className="fas fa-arrow-up"></i> 本周新增 120 个
            </div>
          </div>

          {/* 连续学习 */}
          <div className="card p-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-gray-500 text-sm">连续学习</h3>
                <p className="text-2xl font-bold mt-1">{userData.learningStreak} 天</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <i className="fas fa-fire text-primary text-xl"></i>
              </div>
            </div>
            <div className="mt-3 text-xs text-yellow-500">
              <i className="fas fa-bolt"></i> 再坚持 6 天获得新勋章
            </div>
          </div>
        </div>

        {/* 核心功能入口 */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">开始学习</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link to="#" className="card p-5 text-center hover:bg-gray-50 transition-colors">
              <div className="w-14 h-14 mx-auto rounded-full bg-blue-100 flex items-center justify-center mb-3">
                <i className="fas fa-book-open text-blue-500 text-xl"></i>
              </div>
              <p className="font-medium">训练资料</p>
            </Link>
            <Link to="#" className="card p-5 text-center hover:bg-gray-50 transition-colors">
              <div className="w-14 h-14 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-3">
                <i className="fas fa-language text-green-500 text-xl"></i>
              </div>
              <p className="font-medium">单词练习</p>
            </Link>
            <Link to="#" className="card p-5 text-center hover:bg-gray-50 transition-colors">
              <div className="w-14 h-14 mx-auto rounded-full bg-purple-100 flex items-center justify-center mb-3">
                <i className="fas fa-comments text-purple-500 text-xl"></i>
              </div>
              <p className="font-medium">口语训练</p>
            </Link>
            <Link to="#" className="card p-5 text-center hover:bg-gray-50 transition-colors">
              <div className="w-14 h-14 mx-auto rounded-full bg-orange-100 flex items-center justify-center mb-3">
                <i className="fas fa-graduation-cap text-orange-500 text-xl"></i>
              </div>
              <p className="font-medium">模拟测试</p>
            </Link>
          </div>
        </div>

        {/* 近期训练计划 */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">近期训练计划</h2>
            <Link to="/training" className="text-primary hover:underline text-sm font-medium">
              查看全部 <i className="fas fa-chevron-right text-xs ml-1"></i>
            </Link>
          </div>
          <div className="space-y-4">
            {userData.recentPlans.map((plan) => {
              const statusInfo = getStatusInfo(plan.status)
              return (
                <div key={plan.id} className="card p-5 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-lg">{plan.title}</h3>
                      <p className="text-gray-500 mt-1">{plan.time}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusInfo.className} bg-opacity-10`}>
                      {statusInfo.text}
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${plan.progress}%` }}></div>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-xs text-gray-500">完成进度</span>
                    <span className="text-xs font-medium text-primary">{plan.progress}%</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}

export default HomePage