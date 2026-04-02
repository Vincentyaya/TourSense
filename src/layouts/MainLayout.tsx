import { Link, Outlet, useLocation } from "react-router-dom"
import { LayoutDashboard, Mic, Users, Settings, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { icon: LayoutDashboard, label: "数据看板", path: "/dashboard", hasSub: true },
  { icon: Mic, label: "录音分析", path: "/", hasSub: false },
  { icon: Users, label: "客户管理", path: "/clients", hasSub: false },
  { icon: Settings, label: "管理中心", path: "/settings", hasSub: true },
]

export default function MainLayout() {
  const location = useLocation()

  return (
    <div className="flex min-h-screen bg-gray-50/50">
      {/* Sidebar */}
      <aside className="w-[240px] flex-shrink-0 bg-white border-r border-gray-100 flex flex-col">
        {/* Logo */}
        <div className="h-[72px] flex items-center px-6 gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-lg">
            Ts
          </div>
          <div>
            <h1 className="font-bold text-[18px] leading-tight text-gray-900">TourSense</h1>
            <p className="text-[12px] text-gray-400">AI营销平台</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== "/" && location.pathname.startsWith(item.path))
            return (
              <Link
                key={item.label}
                to={item.path}
                className={cn(
                  "flex items-center justify-between px-3 py-2.5 rounded-lg text-[14px] transition-colors",
                  isActive
                    ? "bg-[#1C1C1E] text-white"
                    : "text-gray-600 hover:bg-gray-50"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-gray-400")} />
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.hasSub && (
                  <ChevronDown className={cn("w-4 h-4", isActive ? "text-gray-400" : "text-gray-300")} />
                )}
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#F9FAFB]">
        <Outlet />
      </main>
    </div>
  )
}
