import { useState } from 'react'
import { Link } from 'react-router-dom'

function TrainingRecordPage() {
  // 当前选中的标签
  const [activeTab, setActiveTab] = useState('ongoing')

  // 模拟训练数据
  const [trainingData] = useState({
    ongoing: [
      {
        id: 1,
        title: '高中英语单词训练',
        time: '2023-07-15 15:30-16:30',
        duration: '50分钟',
        progress: 75,
        trainer: '李老师'
      },
      {
        id: 2,
        title: '英语口语对话练习',
        time: '2023-07-14 14:00-15:00',
        duration: '30分钟',
        progress: 40,
        trainer: '张老师'
      }
    ],
    scheduled: [
      {
        id: 3,
        title: '阅读理解专项训练',
        time: '2023-07-16 16:00-17:00',
        duration: '60分钟',
        progress: 0,
        trainer: '王老师'
      },
      {
        id: 4,
        title: '写作技巧提升',
        time: '2023-07-17 10:00-11:00',
        duration: '60分钟',
        progress: 0,
        trainer: '陈老师'
      }
    ],
    completed: [
      {
        id: 5,
        title: '英语听力训练',
        time: '2023-07-13 19:00-20:00',
        duration: '55分钟',
        progress: 100,
        trainer: '赵老师',
        score: 92
      },
      {
        id: 6,
        title: '语法知识点复习',
        time: '2023-07-12 16:30-17:30',
        duration: '60分钟',
        progress: 100,
        trainer: '刘老师',
        score: 88
      },
      {
        id: 7,
        title: '中考英语模拟题',
        time: '2023-07-10 14:00-16:00',
        duration: '120分钟',
        progress: 100,
        trainer: '孙老师',
        score: 95
      }
    ],
    canceled: [
      {
        id: 8,
        title: '词汇量测试',
        time: '2023-07-09 15:00-16:00',
        duration: '60分钟',
        progress: 0,
        trainer: '周老师',
        reason: '个人原因'
      }
    ]
  })

  // 获取当前标签对应的数据
  const currentData = trainingData[activeTab]

  // 获取标签信息
  const getTabInfo = (tab) => {
    const tabMap = {
      ongoing: { text: '训练中', count: trainingData.ongoing.length },
      scheduled: { text: '已预约', count: trainingData.scheduled.length },
      completed: { text: '已完成', count: trainingData.completed.length },
      canceled: { text: '已取消', count: trainingData.canceled.length }
    }
    return tabMap[tab]
  }

  // 获取状态对应的样式和文本
  const getStatusInfo = (status) => {
    switch (status) {
      case 'ongoing':
        return { className: 'text-yellow-500', text: '训练中' }
      case 'scheduled':
        return { className: 'text-blue-500', text: '已预约' }
      case 'completed':
        return { className: 'text-green-500', text: '已完成' }
      case 'canceled':
        return { className: 'text-gray-500', text: '已取消' }
      default:
        return { className: 'text-gray-500', text: '未知状态' }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部标题栏 */}
      <div className="bg-white shadow-sm py-4 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-xl font-bold">训练记录</h1>
        </div>
      </div>

      {/* 主内容区域 */}
      <main className="max-w-5xl mx-auto py-6 px-4">
        {/* 标签筛选 */}
        <div className="border-b border-gray-200 mb-6">
          <div className="flex space-x-8">
            {['ongoing', 'scheduled', 'completed', 'canceled'].map((tab) => {
              const tabInfo = getTabInfo(tab)
              return (
                <button
                  key={tab}
                  className={`pb-3 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${activeTab === tab ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tabInfo.text}
                  <span className="ml-1 inline-flex items-center justify-center px-1.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {tabInfo.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 训练记录列表 */}
        {currentData.length > 0 ? (
          <div className="space-y-4">
            {currentData.map((item) => {
              const statusInfo = getStatusInfo(activeTab)
              return (
                <div key={item.id} className="card p-5 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-lg">{item.title}</h3>
                      <div className="flex flex-wrap items-center mt-2 text-sm text-gray-500 gap-x-4 gap-y-1">
                        <span><i className="far fa-clock mr-1"></i> {item.time}</span>
                        <span><i className="far fa-user mr-1"></i> {item.trainer}</span>
                        {activeTab === 'completed' && (
                          <span className="text-green-500"><i className="fas fa-star mr-1"></i> 得分: {item.score}</span>
                        )}
                        {activeTab === 'canceled' && (
                          <span className="text-gray-500"><i className="fas fa-exclamation-circle mr-1"></i> 原因: {item.reason}</span>
                        )}
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusInfo.className} bg-opacity-10`}>
                      {statusInfo.text}
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${item.progress}%` }}></div>
                  </div>
                  <div className="flex justify-between mt-4">
                    <span className="text-sm text-gray-500">预计时长: {item.duration}</span>
                    {activeTab !== 'canceled' && (
                      <button className="text-primary hover:underline text-sm font-medium">
                        查看详情
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          // 空状态
          <div className="card p-8 text-center">
            <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <i className="fas fa-calendar-alt text-gray-400 text-2xl"></i>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">暂无{getTabInfo(activeTab).text}的训练记录</h3>
            <p className="text-gray-500 mb-6">
              {activeTab === 'ongoing' && '您目前没有进行中的训练，快去开始新的学习吧！'}
              {activeTab === 'scheduled' && '您目前没有预约的训练，去预约一个新的课程吧！'}
              {activeTab === 'completed' && '您还没有完成任何训练，继续加油！'}
              {activeTab === 'canceled' && '您没有取消过任何训练，很棒！'}
            </p>
            {activeTab === 'ongoing' || activeTab === 'scheduled' ? (
              <Link to="/" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                去首页开始学习
              </Link>
            ) : null}
          </div>
        )}
      </main>
    </div>
  )
}

export default TrainingRecordPage