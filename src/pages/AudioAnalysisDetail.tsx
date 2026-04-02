import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { ArrowLeft, User, Calendar, Settings, Sparkles, CheckCircle2, AlertTriangle, AlertCircle, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { api } from "@/lib/api"

export default function AudioAnalysisDetail() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState("总结")
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const tabs = ["总结", "关注点", "时间轴", "评分", "竞品"]

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return
      setLoading(true)
      try {
        const res = await api.getAudioDetail(id)
        setData(res.data)
      } catch (error) {
        console.error("Failed to fetch detail:", error)
      } finally {
        setLoading(false)
      }
    }
    
    fetchData()
  }, [id])

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-white">
        <div className="text-center text-gray-500">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-[#1C1C1E]" />
          正在加载分析数据...
        </div>
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="flex flex-col h-full bg-white overflow-auto">
      {/* Header */}
      <div className="h-[72px] flex items-center justify-between px-8 border-b border-gray-100 bg-white sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-[18px] font-medium text-gray-900">{data.title}</h2>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 text-gray-700 border border-gray-200 rounded-md hover:bg-gray-50 text-[14px] font-medium transition-colors bg-[#F9FAFB]">
          导出报告
        </button>
      </div>

      <div className="p-8 max-w-[1200px] w-full mx-auto space-y-6">
        {/* Info Cards */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-5 border border-gray-100 rounded-xl bg-white shadow-sm">
            <div className="text-[13px] text-gray-500 mb-2">绑定客户</div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[20px] font-semibold text-gray-900">{data.client}</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500">
                <User className="w-4 h-4" />
              </div>
            </div>
          </div>
          <div className="p-5 border border-gray-100 rounded-xl bg-white shadow-sm">
            <div className="text-[13px] text-gray-500 mb-2">录音时间</div>
            <div className="flex items-center justify-between">
              <span className="text-[20px] font-semibold text-gray-900">{data.date}</span>
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500">
                <Calendar className="w-4 h-4" />
              </div>
            </div>
          </div>
          <div className="p-5 border border-gray-100 rounded-xl bg-white shadow-sm">
            <div className="text-[13px] text-gray-500 mb-2">综合评分</div>
            <div className="flex items-center justify-between">
              <div className="flex items-baseline gap-1">
                <span className="text-[28px] font-bold text-gray-900 leading-none">{data.score}</span>
                <span className="text-[14px] text-gray-400">/100</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500">
                <Settings className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex items-center gap-2">
          {data.tags.map((tag: string) => (
            <span key={tag} className="px-4 py-1.5 bg-[#F1F2F4] text-gray-600 text-[13px] rounded-full">
              {tag}
            </span>
          ))}
          <button className="px-4 py-1.5 text-gray-400 text-[13px] hover:text-gray-600 border border-dashed border-gray-300 rounded-full">
            + 添加标签
          </button>
        </div>

        {/* Speakers */}
        <div className="p-6 border border-gray-100 rounded-xl bg-white">
          <div className="flex items-center gap-2 text-[14px] text-gray-600 mb-6">
            <UsersIcon className="w-4 h-4" />
            <span>发言人信息</span>
          </div>
          <div className="flex gap-12">
            <div className="flex-1 flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-medium border-2 border-white shadow-sm">
                  招
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[14px] font-medium text-gray-900">{data.speakers.host.name}</span>
                  <span className="text-[13px] text-gray-400">{data.speakers.host.percentage}%</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${data.speakers.host.percentage}%` }}></div>
                </div>
              </div>
            </div>

            <div className="flex-1 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#3B4252] flex items-center justify-center text-white font-medium border-2 border-white shadow-sm">
                客
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[14px] font-medium text-gray-900">{data.speakers.client.name}</span>
                  <span className="text-[13px] text-gray-400">{data.speakers.client.percentage}%</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#4A5568] rounded-full" style={{ width: `${data.speakers.client.percentage}%` }}></div>
                </div>
              </div>
            </div>

            <div className="flex-1 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#4C566A] flex items-center justify-center text-white font-medium border-2 border-white shadow-sm">
                陪
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[14px] font-medium text-gray-900">{data.speakers.companion.name}</span>
                  <span className="text-[13px] text-gray-400">{data.speakers.companion.percentage}%</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#4C566A] rounded-full" style={{ width: `${data.speakers.companion.percentage}%` }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-8 border-b border-gray-100">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "py-4 text-[15px] font-medium relative transition-colors",
                activeTab === tab ? "text-gray-900" : "text-gray-500 hover:text-gray-700"
              )}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-900 rounded-t-full"></div>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "总结" && (
          <div className="space-y-6">
            {/* AI Insight */}
            <div className="p-6 bg-[#1C1C1E] rounded-xl flex gap-4 text-white">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-[16px] font-medium mb-2">深度洞察摘要</h3>
                <p className="text-[14px] text-gray-300 leading-relaxed">
                  {data.insight}
                </p>
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 gap-6">
              {/* Client Needs */}
              <div className="p-6 border border-gray-100 rounded-xl bg-white">
                <div className="flex items-center gap-2 text-gray-900 font-medium mb-6">
                  <User className="w-5 h-5" />
                  <span>客户需求</span>
                </div>
                <div className="space-y-5">
                  <div className="flex gap-4">
                    <span className="text-[13px] text-gray-400 w-16 flex-shrink-0">面积需求</span>
                    <p className="text-[14px] text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: data.needs.area.replace(/(\d+㎡)/g, '<span class="font-medium text-gray-900">$1</span>') }} />
                  </div>
                  <div className="flex gap-4">
                    <span className="text-[13px] text-gray-400 w-16 flex-shrink-0">是否装修</span>
                    <p className="text-[14px] text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: data.needs.decoration.replace(/(自装修（定制化）)/g, '<span class="font-medium text-gray-900">$1</span>') }} />
                  </div>
                  <div className="flex gap-4 items-center">
                    <span className="text-[13px] text-gray-400 w-16 flex-shrink-0">预算区间</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[15px] font-bold text-gray-900 bg-gray-50 px-3 py-1 rounded">{data.needs.budget.range}</span>
                      <span className="text-[12px] text-gray-400">{data.needs.budget.note}</span>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-[13px] text-gray-400 w-16 flex-shrink-0">决策角色</span>
                    <p className="text-[14px] text-gray-700 leading-relaxed">
                      {data.needs.roles}
                    </p>
                  </div>
                </div>
              </div>

              {/* Core Focus */}
              <div className="p-6 border border-gray-100 rounded-xl bg-white">
                <div className="flex items-center gap-2 text-gray-900 font-medium mb-6">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>核心关注点</span>
                </div>
                <div className="space-y-6">
                  {data.focusPoints.map((point: any) => (
                    <div key={point.id} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-[14px] font-bold text-gray-900 flex-shrink-0">
                        {point.id}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[15px] font-medium text-gray-900">{point.title}</span>
                          <span className="text-[12px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded">{point.tag}</span>
                        </div>
                        <p className="text-[14px] text-gray-500 leading-relaxed">
                          {point.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Difficulties */}
              <div className="p-6 border border-gray-100 rounded-xl bg-white">
                <div className="flex items-center gap-2 text-gray-900 font-medium mb-6">
                  <AlertTriangle className="w-5 h-5" />
                  <span>沟通难点 / 问题</span>
                </div>
                <div className="space-y-6">
                  {data.difficulties.map((diff: any, i: number) => (
                    <div key={i}>
                      <h4 className="text-[14px] font-medium text-gray-900 mb-1">{diff.title}</h4>
                      <p className="text-[13px] text-gray-500 leading-relaxed">
                        {diff.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risks */}
              <div className="p-6 border border-gray-100 rounded-xl bg-white">
                <div className="flex items-center gap-2 text-gray-900 font-medium mb-6">
                  <AlertCircle className="w-5 h-5" />
                  <span>潜在风险</span>
                </div>
                <div className="space-y-3">
                  {data.risks.map((risk: any, i: number) => (
                    <div key={i} className="p-4 rounded-lg bg-red-50/50 border border-red-100/50 flex gap-3">
                      <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-[13px] font-medium text-gray-900 mb-1">{risk.title}</h4>
                        <p className="text-[13px] text-gray-500">{risk.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Budget Card */}
            <div className="p-6 border border-gray-100 rounded-xl bg-white flex items-center justify-between">
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-gray-500">
                    <Settings className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[12px] text-gray-400 mb-0.5">预算类型</div>
                    <div className="text-[14px] font-medium text-gray-900">{data.budgetAnalysis.type}</div>
                  </div>
                </div>
                
                <div>
                  <div className="text-[12px] text-gray-400 mb-1">心理预算区间</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[20px] font-bold text-gray-900">{data.budgetAnalysis.range}</span>
                    <span className="text-[13px] text-gray-500">{data.budgetAnalysis.unit}</span>
                    <div className="w-[200px] h-2 bg-gray-100 rounded-full ml-4 overflow-hidden flex">
                      <div className="w-1/3 bg-gray-100"></div>
                      <div className="w-1/4 bg-gray-300 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-[12px] text-gray-400 mb-1">谈判特点</div>
                <div className="text-[14px] text-gray-700">{data.budgetAnalysis.features}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function UsersIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}
