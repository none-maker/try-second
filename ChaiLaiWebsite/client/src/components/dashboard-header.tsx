import { Button } from "@/components/ui/button";
import { Plus, ChevronDown } from "lucide-react";

interface DashboardHeaderProps {
  title: string;
  subtitle: string;
  onAddProperty?: () => void;
}

export function DashboardHeader({ title, subtitle, onAddProperty }: DashboardHeaderProps) {
  return (
    <header className="bg-white border-b border-border px-8 py-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">{title}</h1>
          <p className="text-muted-foreground mt-1">{subtitle}</p>
        </div>
        
        <div className="flex items-center space-x-4">
          {onAddProperty && (
            <Button 
              onClick={onAddProperty}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              data-testid="button-add-property"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Property
            </Button>
          )}
          
          {/* User Profile Dropdown */}
          <div className="relative">
            <div className="flex items-center space-x-3 p-2 rounded-md hover:bg-muted transition-colors cursor-pointer">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground text-sm font-medium">PP</span>
              </div>
              <div className="text-left">
                <p className="text-sm font-medium text-foreground" data-testid="text-username">PoMg PoMg</p>
                <p className="text-xs text-muted-foreground" data-testid="text-role">Property Manager</p>
              </div>
              <ChevronDown className="text-muted-foreground w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
