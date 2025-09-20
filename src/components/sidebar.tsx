import { 
  LayoutDashboard, 
  FileText, 
  DollarSign, 
  Package, 
  TrendingUp, 
  Settings, 
  Zap,
  Target,
  BarChart3
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tenders', label: 'Tender Assistant', icon: Target },
    { id: 'finance', label: 'Financial Twin', icon: DollarSign },
    { id: 'operations', label: 'Operations', icon: Package },
    { id: 'growth', label: 'Growth Hub', icon: TrendingUp },
    { id: 'simulator', label: 'What-If Simulator', icon: Zap },
  ];

  return (
    <div className="w-64 bg-card border-r border-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-lg">Digital Twin</h2>
            <p className="text-sm text-muted-foreground">Virtual COO</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onSectionChange(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-primary text-primary-foreground' 
                      : 'hover:bg-accent text-foreground'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom section */}
      <div className="p-4 border-t border-border">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-accent text-foreground">
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
        
        <div className="mt-4 p-3 bg-muted rounded-lg">
          <p className="text-sm">Startup Health Score</p>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex-1 bg-background rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full w-3/4"></div>
            </div>
            <span className="text-sm">78%</span>
          </div>
        </div>
      </div>
    </div>
  );
}