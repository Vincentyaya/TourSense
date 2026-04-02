import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Search, ChevronDown, Trash2, Download, Upload, Loader2 } from "lucide-react"
import { api } from "@/lib/api"

type AudioItem = {
  id: number
  title: string
  client: string
  tags: string[]
  score: number
  manager: string
  time: string
}

export default function AudioAnalysisList() {
  const navigate = useNavigate()
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [data, setData] = useState<AudioItem[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")

  const fetchData = async () => {
    setLoading(true)
    try {
      const res = await api.getAudioList({ search })
      setData(res.data.list)
    } catch (error) {
      console.error("Failed to fetch list:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [search])

  const handleDelete = async () => {
    if (selectedIds.length === 0) return
    
    if (window.confirm(`确定要删除选中的 ${selectedIds.length} 条记录吗？`)) {
      setLoading(true)
      await api.deleteAudio(selectedIds)
      setSelectedIds([])
      await fetchData()
    }
  }

  const toggleSelect = (id: number) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id))
    } else {
      setSelectedIds([...selectedIds, id])
    }
  }

  const toggleAll = () => {
    if (selectedIds.length === data.length && data.length > 0) {
      setSelectedIds([])
    } else {
      setSelectedIds(data.map((item) => item.id))
    }
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Top Header Actions */}
      <div className="h-[72px] flex items-center justify-end px-8 gap-3 border-b border-gray-100 bg-white">
        <button 
          onClick={handleDelete}
          disabled={selectedIds.length === 0 || loading}
          className="flex items-center gap-2 px-4 py-2 text-[#FF4D4F] border border-[#FF4D4F]/20 rounded-md hover:bg-red-50 text-[14px] font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Trash2 className="w-4 h-4" />
          删除
        </button>
        <button className="flex items-center gap-2 px-4 py-2 text-gray-700 border border-gray-200 rounded-md hover:bg-gray-50 text-[14px] font-medium transition-colors bg-[#F9FAFB]">
          <Download className="w-4 h-4 text-gray-500" />
          导出
        </button>
        <button className="flex items-center gap-2 px-4 py-2 text-white bg-[#1C1C1E] rounded-md hover:bg-black text-[14px] font-medium transition-colors">
          <Upload className="w-4 h-4" />
          上传录音
        </button>
      </div>

      <div className="flex-1 p-6 overflow-auto">
        {/* Filters */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="relative w-[280px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="搜索录音标题或客户名称"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-md text-[14px] focus:outline-none focus:ring-1 focus:ring-gray-300"
              />
            </div>
            
            <div className="relative">
              <select className="appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-md text-[14px] text-gray-700 bg-white focus:outline-none focus:ring-1 focus:ring-gray-300 min-w-[120px]">
                <option>负责人: 全部</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>

            <div className="relative">
              <select className="appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-md text-[14px] text-gray-700 bg-white focus:outline-none focus:ring-1 focus:ring-gray-300 min-w-[160px]">
                <option>创建时间: 过去 30 天</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
          
          <button className="text-[14px] text-gray-400 hover:text-gray-600">重置筛选</button>
        </div>

        {/* Table */}
        <div className="border border-gray-100 rounded-lg overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="py-4 pl-6 pr-4 w-[60px]">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-300 text-[#1C1C1E] focus:ring-[#1C1C1E] cursor-pointer"
                    checked={data.length > 0 && selectedIds.length === data.length}
                    onChange={toggleAll}
                  />
                </th>
                <th className="py-4 px-4 text-[13px] font-medium text-gray-500">录音标题</th>
                <th className="py-4 px-4 text-[13px] font-medium text-gray-500">绑定客户</th>
                <th className="py-4 px-4 text-[13px] font-medium text-gray-500">录音标签</th>
                <th className="py-4 px-4 text-[13px] font-medium text-gray-500">评分</th>
                <th className="py-4 px-4 text-[13px] font-medium text-gray-500">负责人</th>
                <th className="py-4 px-4 text-[13px] font-medium text-gray-500">创建时间</th>
                <th className="py-4 px-6 text-[13px] font-medium text-gray-500 text-right">操作</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={8} className="py-20 text-center text-gray-500">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
                    加载中...
                  </td>
                </tr>
              ) : data.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-20 text-center text-gray-500">
                    暂无数据
                  </td>
                </tr>
              ) : (
                data.map((row) => (
                  <tr key={row.id} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 pl-6 pr-4">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-gray-300 text-[#1C1C1E] focus:ring-[#1C1C1E] cursor-pointer accent-[#1C1C1E]"
                      checked={selectedIds.includes(row.id)}
                      onChange={() => toggleSelect(row.id)}
                    />
                  </td>
                  <td className="py-4 px-4 text-[14px] text-gray-900">{row.title}</td>
                  <td className="py-4 px-4 text-[14px] text-gray-600">{row.client}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {row.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className={`px-2.5 py-1 text-[12px] rounded-full ${
                            tag === '+2' 
                              ? 'text-gray-500 bg-gray-50' 
                              : 'text-gray-600 bg-[#F1F2F4]'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-bold text-[14px] text-gray-900">{row.score}</span>
                  </td>
                  <td className="py-4 px-4 text-[14px] text-gray-600">{row.manager}</td>
                  <td className="py-4 px-4 text-[14px] text-gray-500">{row.time}</td>
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => navigate(`/analysis/${row.id}`)}
                      className="text-[14px] text-gray-600 hover:text-gray-900 font-medium"
                    >
                      查看
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
          </table>

          {/* Pagination */}
          <div className="flex items-center justify-between px-6 py-4 bg-white border-t border-gray-100">
            <div className="flex items-center gap-4 text-[14px] text-gray-500">
              <span>共 128 条</span>
              <div className="relative">
                <select className="appearance-none pl-3 pr-8 py-1.5 border border-gray-200 rounded-md text-[13px] text-gray-700 bg-white focus:outline-none">
                  <option>10条/页</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button className="w-8 h-8 flex items-center justify-center rounded text-gray-400 hover:bg-gray-50">
                <ChevronDown className="w-4 h-4 rotate-90" />
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded border border-gray-200 text-gray-600 hover:bg-gray-50 text-[14px]">
                1
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded bg-[#1C1C1E] text-white text-[14px]">
                2
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded text-gray-400 hover:bg-gray-50">
                <ChevronDown className="w-4 h-4 -rotate-90" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
