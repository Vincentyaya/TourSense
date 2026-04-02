// Mock Data
export const mockAudioList = [
  { id: 1, title: "20231024 客户访谈 - A座", client: "特斯拉", tags: ["商业地产"], score: 85, manager: "王小二", time: "2023-10-24 14:00" },
  { id: 2, title: "新项目意向咨询", client: "百度", tags: ["商业地产", "写字楼租赁", "+2"], score: 92, manager: "李明", time: "2023-10-24 10:30" },
  { id: 3, title: "合同细节条款确认", client: "字节", tags: ["合同签约"], score: 78, manager: "张伟", time: "2023-10-23 16:15" },
  { id: 4, title: "意向租户带看录音", client: "京东", tags: ["实地考察"], score: 65, manager: "李明", time: "2023-10-23 09:45" },
  { id: 5, title: "日常拓客拜访 - 滨江中心", client: "美团", tags: ["商务谈判"], score: 82, manager: "王小二", time: "2023-10-22 15:30" },
  { id: 6, title: "意向续约沟通", client: "拼多多", tags: ["合同签约"], score: 90, manager: "李明", time: "2023-10-22 11:20" },
  { id: 7, title: "客户入驻细节对接", client: "抖音集团", tags: ["实地考察"], score: 76, manager: "张伟", time: "2023-10-21 16:45" },
  { id: 8, title: "意向落位谈判", client: "出门问问", tags: ["商务谈判"], score: 91, manager: "李明", time: "2023-10-20 10:30" },
  { id: 9, title: "租赁合同条款修改确认", client: "昆仑万维", tags: ["合同签约"], score: 84, manager: "王小二", time: "2023-10-19 11:15" },
]

export const mockAudioDetail = {
  id: 1,
  title: "关于世纪大道写字楼带看录音",
  client: "特斯联客户",
  date: "2023-10-24",
  score: 88,
  tags: ["区位需求", "硬件需求", "高意向", "价格敏感"],
  speakers: {
    host: { name: "张先生 (主决策)", percentage: 55 },
    client: { name: "张先生 (主决策)", percentage: 32 },
    companion: { name: "李女士 (随行)", percentage: 13 }
  },
  insight: "客户为成本敏感型科技企业，需求明确但与项目存在价格及产品适配差距，当前处于多项目对比阶段，需通过方案优化推动转化。",
  needs: {
    area: "明确需求约 2000㎡，倾向整层或接近整层（项目单层约1900㎡，客户接受该匹配方案），并存在多层联动（两层）的探讨。",
    decoration: "倾向 自装修（定制化），关注是否支持机房、展厅、设备部署等非标准空间需求。",
    budget: { range: "50-60元/㎡·月", note: "（远低于报价 70+）" },
    roles: "多人联合决策，其中技术/成本角色具备核心决策影响力。"
  },
  focusPoints: [
    { id: "01", title: "租金 / 总成本", tag: "#首要因素", desc: "多次对价格进行对比质疑，主动提及竞品价格，对成本高度敏感。" },
    { id: "02", title: "空间适配能力", tag: "#关键因素", desc: "重点关注服务器部署、机房需求及展厅设置，本质为业务场景满足度。" }
  ],
  difficulties: [
    { title: "价格不匹配", desc: "明确认为报价高于市场同类，存在较强压价倾向。" },
    { title: "技术支持能力不清晰", desc: "对荷载、电力、机房等细节追问，招商侧回答泛化，支撑力度不足。" },
    { title: "非标准需求适配不足", desc: "智能化改造与其力需求与标准写字楼产品存在匹配偏差。" }
  ],
  risks: [
    { title: "竞品对比风险", desc: "已明确对比五矿等低价项目，替代选项明显。" },
    { title: "预算不匹配风险", desc: "价差达20%以上，无方案调整则成交难度极高。" },
    { title: "需求复杂度风险", desc: "科技型非标需求若无法满足，面临直接流失。" }
  ],
  budgetAnalysis: {
    type: "半明确",
    range: "50 - 60",
    unit: "元/㎡·月",
    features: "\"已形成明确市场认知，但仍存在一定谈判空间。\""
  }
}

// API Mock Functions
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const api = {
  // 获取录音列表
  getAudioList: async (params?: { search?: string, manager?: string, dateRange?: string, page?: number, pageSize?: number }) => {
    await delay(500) // Simulate network latency
    let data = [...mockAudioList]
    
    // Simple search filter
    if (params?.search) {
      data = data.filter(item => 
        item.title.includes(params.search!) || 
        item.client.includes(params.search!)
      )
    }
    
    return {
      code: 0,
      message: "success",
      data: {
        list: data,
        total: data.length,
        page: params?.page || 1,
        pageSize: params?.pageSize || 10
      }
    }
  },

  // 获取录音详情
  getAudioDetail: async (id: string | number) => {
    await delay(600)
    // In a real app, we'd fetch by ID. Here we just return the mock detail for any ID
    return {
      code: 0,
      message: "success",
      data: { ...mockAudioDetail, id: Number(id) }
    }
  },

  // 删除录音
  deleteAudio: async (_ids: number[]) => {
    await delay(400)
    return {
      code: 0,
      message: "删除成功",
      data: null
    }
  }
}
