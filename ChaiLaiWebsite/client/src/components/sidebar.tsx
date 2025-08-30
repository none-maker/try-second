import { Link } from "wouter";
import { useSidebar } from "@/hooks/use-sidebar";
import { cn } from "@/lib/utils";
import {
  Building,
  ChartPie,
  Users,
  File,
  ChartLine,
  PlusCircle,
  MinusCircle,
  Wrench,
  FolderOpen,
  BarChart3,
  Settings,
  ArrowUp,
} from "lucide-react";

const navigationItems = [
  { id: "dashboard", label: "Dashboard", icon: ChartPie, href: "/" },
  { id: "properties", label: "Properties", icon: Building, href: "/properties" },
  { id: "tenants", label: "Tenants", icon: Users, href: "/tenants" },
  { id: "leases", label: "Leases", icon: File, href: "/leases" },
  { id: "financials", label: "Financials", icon: ChartLine, href: "/financials" },
  { id: "income", label: "Income", icon: PlusCircle, href: "/income" },
  { id: "expenses", label: "Expenses", icon: MinusCircle, href: "/expenses" },
  { id: "maintenance", label: "Maintenance", icon: Wrench, href: "/maintenance" },
  { id: "documents", label: "Documents", icon: FolderOpen, href: "/documents" },
  { id: "analytics", label: "Analytics", icon: BarChart3, href: "/analytics" },
  { id: "settings", label: "Settings", icon: Settings, href: "/settings" },
];

export function Sidebar() {
  const { isCollapsed, activeMenuItem, setActiveMenuItem } = useSidebar();

  return (
    <aside className={cn(
      "bg-white border-r border-border flex flex-col shadow-sm transition-all duration-300",
      isCollapsed ? "w-16" : "w-60"
    )}>
      {/* Brand Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
            <Building className="text-primary-foreground w-4 h-4" />
          </div>
          {!isCollapsed && (
            <div>
              <h1 className="text-lg font-semibold text-foreground">Property Master Pro</h1>
              <p className="text-xs text-muted-foreground">Professional Management</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-1">
        {navigationItems.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            onClick={() => setActiveMenuItem(item.id)}
            data-testid={`nav-${item.id}`}
          >
            <div
              className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-md font-medium transition-colors cursor-pointer",
                activeMenuItem === item.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && <span>{item.label}</span>}
            </div>
          </Link>
        ))}
      </nav>

      {/* Upgrade Section */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-3 px-3 py-2 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer">
          <ArrowUp className="w-5 h-5 flex-shrink-0" />
          {!isCollapsed && <span>Upgrade</span>}
        </div>
      </div>
    </aside>
  );
}
