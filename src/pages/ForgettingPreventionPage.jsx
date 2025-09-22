import { useState } from 'react'
import { Link } from 'react-router-dom'

function ForgettingPreventionPage() {
  // 当前选中的日期
  const [selectedDate, setSelectedDate] = useState(6)
  // 当前选中的标签
  const [activeTab, setActiveTab] = useState('calendar')

  // 生成21天日期
  const generateDays = () => {
    const today = new Date()
    const days = []
    for (let i = 0; i < 21; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      
      // 模拟数据
      const isCompleted = i < 6 // 前6天已完成
      const isInProgress = i === 6 // 今天进行中
      const hasReview = i % 3 === 0 // 每3天有复习
      const wordsCount = 20 + Math.floor(Math.random() * 30)
      
      days.push({
        day: i + 1,
        date: date.toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' }),
        dayOfWeek: date.toLocaleDateString('zh-CN', { weekday: 'short' }),
        isCompleted,
        isInProgress,
        hasReview,
        wordsCount
      })
    }
    return days
  }

  const days = generateDays()

  // 模拟今日任务
  const [todayTasks] = useState([
    {
      id: 1,
      word: 'abandon',
      pronunciation: '/əˈbændən/',
      partOfSpeech: 'verb',
      definition: '放弃；抛弃',
      example: 'He had to abandon his journey due to the bad weather.',
      completed: true
    },
    {
      id: 2,
      word: 'ability',
      pronunciation: '/əˈbɪləti/',
      partOfSpeech: 'noun',
      definition: '能力；才能',
      example: 'She has the ability to speak four languages.',
      completed: true
    },
    {
      id: 3,
      word: 'abroad',
      pronunciation: '/əˈbrɔːd/',
      partOfSpeech: 'adverb',
      definition: '在国外；到国外',
      example: 'He went abroad to study.',
      completed: false
    },
    {
      id: 4,
      word: 'absent',
      pronunciation: '/ˈæbsənt/',
      partOfSpeech: 'adjective',
      definition: '缺席的；不在场的',
      example: 'She was absent from school yesterday.',
      completed: false
    },
    {
      id: 5,
      word: 'absolute',
      pronunciation: '/ˈæbsəluːt/',
      partOfSpeech: 'adjective',
      definition: '绝对的；完全的',
      example: 'There is no absolute truth in this world.',
      completed: false
    }
  ])

  // 统计数据
  const [statistics] = useState({
    totalWords: 1200,
    masteredWords: 850,
    reviewRate: 78,
    consecutiveDays: 6
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部标题栏 */}
      <div className="bg-white shadow-sm py-4 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-xl font-bold">抗遗忘计划</h1>
        </div>
      </div>

      {/* 进度概览 */}
      <div className="bg-primary text-white py-6 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap justify-between">
            <div className="mb-4 md:mb-0">
              <h2 className="text-2xl font-bold">21天抗遗忘计划</h2>
              <p className="text-primary-light mt-1">坚持每日学习，战胜遗忘曲线</p>
            </div>
            <div className="flex space-x-6">
              <div className="text-center">
                <p className="text-sm opacity-80">已完成天数</p>
                <p className="text-2xl font-bold">{statistics.consecutiveDays}天</p>
              </div>
              <div className="text-center">
                <p className="text-sm opacity-80">掌握单词</p>
                <p className="text-2xl font-bold">{statistics.masteredWords}个</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 主内容区域 */}
      <main className="max-w-5xl mx-auto py-6 px-4">
        {/* 标签切换 */}
        <div className="border-b border-gray-200 mb-6">
          <div className="flex space-x-8">
            <button
              className={`pb-3 px-1 border-b-2 font-medium text-sm ${activeTab === 'calendar' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              onClick={() => setActiveTab('calendar')}
            >
              计划日历
            </button>
            <button
              className={`pb-3 px-1 border-b-2 font-medium text-sm ${activeTab === 'today' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              onClick={() => setActiveTab('today')}
            >
              今日任务
            </button>
          </div>
        </div>

        {/* 内容区域 */}
        {activeTab === 'calendar' ? (
          <div className="space-y-6">
            {/* 21天日历 */}
            <div className="card p-4">
              <h3 className="font-medium text-lg mb-4">学习日历</h3>
              <div className="grid grid-cols-7 gap-2">
                {days.map((day) => (
                  <div
                    key={day.day}
                    className={`calendar-day flex flex-col items-center justify-center p-3 rounded-lg cursor-pointer transition-all ${day.isCompleted ? 'bg-green-50 border-green-200 border' : day.isInProgress ? 'bg-primary text-white border-primary-dark border ring-2 ring-primary-light' : 'bg-white border border-gray-200 hover:bg-gray-50'}`}
                    onClick={() => setSelectedDate(day.day - 1)}
                  >
                    <span className="text-sm font-medium">第{day.day}天</span>
                    <span className="text-xs my-1">{day.date}</span>
                    <span className="text-xs">{day.dayOfWeek}</span>
                    {day.hasReview && (
                      <span className="text-xs mt-1 bg-yellow-100 text-yellow-800 px-1.5 py-0.5 rounded-full">复习</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 数据统计 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="card p-5">
                <h3 className="font-medium text-lg mb-4">学习进度</h3>
                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>总体进度</span>
                      <span className="font-medium">{Math.floor((statistics.consecutiveDays / 21) * 100)}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill bg-primary" style={{ width: `${Math.floor((statistics.consecutiveDays / 21) * 100)}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>单词掌握率</span>
                      <span className="font-medium">{Math.floor((statistics.masteredWords / statistics.totalWords) * 100)}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill bg-green-500" style={{ width: `${Math.floor((statistics.masteredWords / statistics.totalWords) * 100)}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>复习完成率</span>
                      <span className="font-medium">{statistics.reviewRate}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill bg-yellow-500" style={{ width: `${statistics.reviewRate}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card p-5">
                <h3 className="font-medium text-lg mb-4">第{selectedDate + 1}天详情</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">学习日期</span>
                    <span className="font-medium">{days[selectedDate].date}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">学习状态</span>
                    <span className={`font-medium ${days[selectedDate].isCompleted ? 'text-green-500' : days[selectedDate].isInProgress ? 'text-primary' : 'text-gray-400'}`}>
                      {days[selectedDate].isCompleted ? '已完成' : days[selectedDate].isInProgress ? '进行中' : '未开始'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">学习单词数</span>
                    <span className="font-medium">{days[selectedDate].wordsCount}个</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">是否有复习</span>
                    <span className="font-medium">{days[selectedDate].hasReview ? '是' : '否'}</span>
                  </div>
                  {days[selectedDate].isInProgress && (
                    <button className="w-full bg-primary hover:bg-primary-dark text-white py-2 rounded-md transition-colors mt-2">
                      继续学习
                    </button>
                  )}
                  {!days[selectedDate].isCompleted && !days[selectedDate].isInProgress && (
                    <button className="w-full bg-gray-200 text-gray-500 py-2 rounded-md mt-2 cursor-not-allowed">
                      未到学习时间
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          // 今日任务
          <div className="space-y-6">
            <div className="card p-5">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-medium text-lg">今日学习任务</h3>
                <span className="text-sm text-gray-500">{days[6].date}</span>
              </div>
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-10 h-10 bg-primary-light text-primary rounded-full flex items-center justify-center font-bold">
                  {statistics.consecutiveDays}
                </div>
                <div>
                  <p className="font-medium">已连续学习{statistics.consecutiveDays}天</p>
                  <p className="text-sm text-gray-500">继续保持，加油！</p>
                </div>
              </div>
              
              {/* 任务列表 */}
              <div className="space-y-3">
                {todayTasks.map((task) => (
                  <div
                    key={task.id}
                    className={`p-3 rounded-lg border ${task.completed ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={task.completed}
                          className="h-5 w-5 text-primary border-gray-300 rounded focus:ring-primary"
                        />
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">{task.word}</span>
                            <span className="text-sm text-gray-500 italic">{task.pronunciation}</span>
                          </div>
                          <p className="text-sm text-gray-600">{task.definition}</p>
                        </div>
                      </div>
                      <button className="text-gray-400 hover:text-primary">
                        <i className="fas fa-volume-up"></i>
                      </button>
                    </div>
                    {task.example && (
                      <p className="text-sm text-gray-500 italic mt-2 ml-8">
                        {task.example}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="mt-6">
                <button className="w-full bg-primary hover:bg-primary-dark text-white py-2.5 rounded-md transition-colors">
                  开始学习
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default ForgettingPreventionPage