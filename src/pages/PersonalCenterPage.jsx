import { useState } from 'react'
import { Link } from 'react-router-dom'

function PersonalCenterPage() {
  // 模拟用户信息
  const [userInfo] = useState({
    name: '张明',
    avatar: 'https://picsum.photos/150/150',
    studentId: 'ZS20230715',
    institution: '北京大学附属中学',
    level: '高中二年级',
    joinDate: '2023-03-15'
  })

  // 模拟统计数据
  const [statistics] = useState({
    totalSessions: 45,
    totalHours: 68,
    averageScore: 87,
    totalAmount: 2680
  })

  // 模拟学习趋势数据
  const [learningTrend] = useState([
    { month: '3月', hours: 12 },
    { month: '4月', hours: 15 },
    { month: '5月', hours: 18 },
    { month: '6月', hours: 14 },
    { month: '7月', hours: 9 }
  ])

  // 功能入口数据
  const [functionEntries] = useState([
    {
      id: 1,
      title: '词汇测试',
      icon: 'fas fa-book-open',
      color: 'bg-blue-100 text-blue-600',
      description: '测试你的词汇量水平'
    },
    {
      id: 2,
      title: '测试记录',
      icon: 'fas fa-chart-line',
      color: 'bg-green-100 text-green-600',
      description: '查看历史测试成绩'
    },
    {
      id: 3,
      title: '学习计划',
      icon: 'fas fa-calendar-alt',
      color: 'bg-yellow-100 text-yellow-600',
      description: '管理你的学习计划'
    },
    {
      id: 4,
      title: '我的收藏',
      icon: 'fas fa-star',
      color: 'bg-purple-100 text-purple-600',
      description: '查看收藏的单词和文章'
    },
    {
      id: 5,
      title: '学习笔记',
      icon: 'fas fa-sticky-note',
      color: 'bg-red-100 text-red-600',
      description: '查看和管理学习笔记'
    },
    {
      id: 6,
      title: '单词本',
      icon: 'fas fa-list-ul',
      color: 'bg-indigo-100 text-indigo-600',
      description: '管理你的单词本'
    },
    {
      id: 7,
      title: '学习分析',
      icon: 'fas fa-chart-pie',
      color: 'bg-pink-100 text-pink-600',
      description: '查看详细的学习数据分析'
    },
    {
      id: 8,
      title: '系统设置',
      icon: 'fas fa-cog',
      color: 'bg-gray-100 text-gray-600',
      description: '修改个人设置'
    }
  ])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部标题栏 */}
      <div className="bg-white shadow-sm py-4 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-xl font-bold">个人中心</h1>
        </div>
      </div>

      {/* 用户信息卡片 */}
      <div className="bg-white py-6 px-4 mt-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center md:items-start">
            {/* 头像 */}
            <div className="mb-4 md:mb-0 md:mr-6">
              <div className="relative">
                <img
                  src={userInfo.avatar}
                  alt="用户头像"
                  className="w-24 h-24 rounded-full object-cover border-2 border-white shadow-md"
                />
                <div className="absolute bottom-0 right-0 bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center cursor-pointer">
                  <i className="fas fa-camera text-xs"></i>
                </div>
              </div>
            </div>
            
            {/* 用户信息 */}
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-bold">{userInfo.name}</h2>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-2 text-sm text-gray-500">
                <span>学员编号: {userInfo.studentId}</span>
                <span>年级: {userInfo.level}</span>
                <span>所属机构: {userInfo.institution}</span>
                <span>注册时间: {userInfo.joinDate}</span>
              </div>
              <button className="mt-4 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-1.5 rounded-md text-sm transition-colors">
                编辑资料
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 主内容区域 */}
      <main className="max-w-5xl mx-auto py-6 px-4">
        {/* 数据统计 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="card p-4">
            <p className="text-sm text-gray-500">总训练次数</p>
            <p className="text-2xl font-bold mt-1">{statistics.totalSessions}</p>
            <p className="text-xs text-green-500 mt-1">+12% 较上月</p>
          </div>
          <div className="card p-4">
            <p className="text-sm text-gray-500">总学习时长</p>
            <p className="text-2xl font-bold mt-1">{statistics.totalHours}小时</p>
            <p className="text-xs text-green-500 mt-1">+8% 较上月</p>
          </div>
          <div className="card p-4">
            <p className="text-sm text-gray-500">平均得分</p>
            <p className="text-2xl font-bold mt-1">{statistics.averageScore}分</p>
            <p className="text-xs text-red-500 mt-1">-2% 较上月</p>
          </div>
          <div className="card p-4">
            <p className="text-sm text-gray-500">累计消费</p>
            <p className="text-2xl font-bold mt-1">¥{statistics.totalAmount}</p>
            <p className="text-xs text-green-500 mt-1">+15% 较上月</p>
          </div>
        </div>

        {/* 学习趋势图表 */}
        <div className="card p-5 mb-6">
          <h3 className="font-medium text-lg mb-4">学习趋势</h3>
          <div className="h-64">
            {/* 简化的学习趋势图表 */}
            <div className="flex justify-between items-end h-full">
              {learningTrend.map((item, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div 
                    className="w-10 bg-primary hover:bg-primary-dark rounded-t transition-colors"
                    style={{ height: `${(item.hours / 20) * 100}%` }}
                  ></div>
                  <span className="text-xs text-gray-500 mt-2">{item.month}</span>
                  <span className="text-xs font-medium mt-1">{item.hours}h</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 功能入口 */}
        <div className="card p-5 mb-6">
          <h3 className="font-medium text-lg mb-4">功能中心</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {functionEntries.map((entry) => (
              <div key={entry.id} className="p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
                <div className={`w-10 h-10 ${entry.color} rounded-full flex items-center justify-center mb-3`}>
                  <i className={entry.icon}></i>
                </div>
                <h4 className="font-medium text-sm">{entry.title}</h4>
                <p className="text-xs text-gray-500 mt-1">{entry.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 账户与设置 */}
        <div className="card p-5">
          <h3 className="font-medium text-lg mb-4">账户与设置</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mr-3">
                  <i className="fas fa-credit-card"></i>
                </div>
                <span>我的钱包</span>
              </div>
              <i className="fas fa-chevron-right text-gray-400 text-xs"></i>
            </div>
            <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center mr-3">
                  <i className="fas fa-crown"></i>
                </div>
                <span>会员中心</span>
              </div>
              <i className="fas fa-chevron-right text-gray-400 text-xs"></i>
            </div>
            <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mr-3">
                  <i className="fas fa-headset"></i>
                </div>
                <span>帮助与反馈</span>
              </div>
              <i className="fas fa-chevron-right text-gray-400 text-xs"></i>
            </div>
            <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center mr-3">
                  <i className="fas fa-shield-alt"></i>
                </div>
                <span>隐私设置</span>
              </div>
              <i className="fas fa-chevron-right text-gray-400 text-xs"></i>
            </div>
            <div className="pt-4">
              <button className="w-full bg-white border border-red-500 text-red-500 py-2 rounded-md hover:bg-red-50 transition-colors">
                退出登录
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default PersonalCenterPage