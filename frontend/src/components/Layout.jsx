import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardList,
  FileText,
  CalendarX,
  CalendarDays,
  CreditCard,
  BarChart3,
  Menu,
  X,
  ChevronDown,
  Bell,
  Search,
  University,
} from "lucide-react";

const menuItems = [
  { path: "/", label: "Tableau de Bord", icon: LayoutDashboard },
  { path: "/students", label: "Étudiants", icon: Users },
  { path: "/teachers", label: "Enseignants", icon: GraduationCap },
  { path: "/formations", label: "Formations", icon: BookOpen },
  { path: "/inscriptions", label: "Inscriptions", icon: ClipboardList },
  { path: "/grades", label: "Notes", icon: FileText },
  { path: "/absences", label: "Absences", icon: CalendarX },
  { path: "/schedule", label: "Emplois du Temps", icon: CalendarDays },
  { path: "/payments", label: "Paiements", icon: CreditCard },
  { path: "/analytics", label: "Analytique Big Data", icon: BarChart3 },
];

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside
        className={`${sidebarOpen ? "w-64" : "w-20"} bg-white border-r border-gray-200 transition-all duration-300 flex flex-col fixed h-full z-20`}
      >
        <div className="p-4 border-b border-gray-200 flex items-center gap-3">
          <University className="w-8 h-8 text-primary-600 flex-shrink-0" />
          {sidebarOpen && (
            <div>
              <h1 className="font-bold text-lg text-gray-900 leading-tight">
                UniManager
              </h1>
              <p className="text-xs text-gray-500">Plateforme Universitaire</p>
            </div>
          )}
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`sidebar-link ${isActive ? "active" : ""} ${!sidebarOpen ? "justify-center" : ""}`}
                title={!sidebarOpen ? item.label : ""}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span className="text-sm">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {sidebarOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div
        className={`flex-1 flex flex-col ${sidebarOpen ? "ml-64" : "ml-20"} transition-all duration-300`}
      >
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher..."
                className="w-full pl-10 pr-4 py-2 bg-gray-100 border-0 rounded-lg focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-primary-600 rounded-full flex items-center justify-center text-white font-medium text-sm">
                AD
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-gray-900">
                  Admin Université
                </p>
                <p className="text-xs text-gray-500">Administrateur</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
