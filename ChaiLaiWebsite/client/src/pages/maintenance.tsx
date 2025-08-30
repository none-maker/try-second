import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { DashboardHeader } from "@/components/dashboard-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AddMaintenanceForm } from "@/components/forms/add-maintenance-form";
import { Wrench, AlertTriangle, Clock, CheckCircle, Plus } from "lucide-react";
import type { MaintenanceRequest } from "@shared/schema";

export default function Maintenance() {
  const [showAddMaintenance, setShowAddMaintenance] = useState(false);
  
  const { data: maintenanceRequests, isLoading } = useQuery<MaintenanceRequest[]>({
    queryKey: ["/api/maintenance-requests"],
  });

  const handleAddRequest = () => {
    setShowAddMaintenance(true);
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'high':
        return <AlertTriangle className="w-4 h-4 text-orange-500" />;
      case 'medium':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      default:
        return <Clock className="w-4 h-4 text-blue-500" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'in_progress':
        return <Clock className="w-4 h-4 text-blue-500" />;
      default:
        return <Wrench className="w-4 h-4 text-gray-500" />;
    }
  };

  if (isLoading) {
    return (
      <div className="flex-1 overflow-auto">
        <DashboardHeader 
          title="Maintenance" 
          subtitle="Track and manage maintenance requests"
        />
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map((i) => (
              <Card key={i} className="shadow-sm">
                <CardContent className="p-6">
                  <div className="animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                    <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto">
      <DashboardHeader 
        title="Maintenance" 
        subtitle="Track and manage maintenance requests"
      />
      
      <div className="p-8">
        <div className="mb-6">
          <Button onClick={handleAddRequest} data-testid="button-add-maintenance-request">
            <Plus className="w-4 h-4 mr-2" />
            New Request
          </Button>
        </div>

        {maintenanceRequests && maintenanceRequests.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {maintenanceRequests.map((request) => (
              <Card key={request.id} className="shadow-sm hover:shadow-md transition-shadow" data-testid={`card-maintenance-${request.id}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2">
                      <Wrench className="w-5 h-5 text-primary" />
                      <CardTitle className="text-lg" data-testid={`text-maintenance-title-${request.id}`}>
                        {request.title}
                      </CardTitle>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant={request.status === 'completed' ? 'default' : 'secondary'}>
                        {getStatusIcon(request.status || 'open')}
                        <span className="ml-1">{request.status}</span>
                      </Badge>
                      <Badge variant="outline">
                        {getPriorityIcon(request.priority || 'medium')}
                        <span className="ml-1">{request.priority}</span>
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground" data-testid={`text-maintenance-description-${request.id}`}>
                      {request.description}
                    </p>
                    
                    {request.assignedTo && (
                      <div>
                        <span className="text-sm font-medium">Assigned to: </span>
                        <span className="text-sm text-muted-foreground" data-testid={`text-maintenance-assigned-${request.id}`}>
                          {request.assignedTo}
                        </span>
                      </div>
                    )}
                    
                    {request.estimatedCost && (
                      <div>
                        <span className="text-sm font-medium">Estimated Cost: </span>
                        <span className="text-sm text-muted-foreground" data-testid={`text-maintenance-cost-${request.id}`}>
                          ${parseFloat(request.estimatedCost).toLocaleString()}
                        </span>
                      </div>
                    )}
                    
                    <div className="text-xs text-muted-foreground">
                      Created: {new Date(request.createdAt!).toLocaleDateString()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Wrench className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-medium text-foreground mb-2">No maintenance requests</h3>
            <p className="text-muted-foreground mb-6">Create your first maintenance request to start tracking repairs and upkeep</p>
          </div>
        )}
        
        <AddMaintenanceForm 
          open={showAddMaintenance} 
          onOpenChange={setShowAddMaintenance} 
        />
      </div>
    </div>
  );
}
