import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { DashboardHeader } from "@/components/dashboard-header";
import { MetricCard } from "@/components/metric-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AddPropertyForm } from "@/components/forms/add-property-form";
import { AddMaintenanceForm } from "@/components/forms/add-maintenance-form";
import { 
  Building, 
  DollarSign, 
  Clock, 
  ClipboardList, 
  ArrowRight, 
  Plus,
  ClipboardCheck,
  Wrench,
  History
} from "lucide-react";
import type { Property, MaintenanceRequest } from "@shared/schema";

interface DashboardMetrics {
  totalProperties: number;
  monthlyRevenue: number;
  occupancyRate: number;
  pendingTasks: number;
  urgentTasks: number;
}

export default function Dashboard() {
  const [showAddProperty, setShowAddProperty] = useState(false);
  const [showAddMaintenance, setShowAddMaintenance] = useState(false);
  const [, setLocation] = useLocation();

  const { data: metrics, isLoading } = useQuery<DashboardMetrics>({
    queryKey: ["/api/dashboard/metrics"],
  });

  const { data: properties } = useQuery<Property[]>({
    queryKey: ["/api/properties"],
  });

  const { data: maintenanceRequests } = useQuery<MaintenanceRequest[]>({
    queryKey: ["/api/maintenance-requests"],
  });

  const handleAddProperty = () => {
    setShowAddProperty(true);
  };

  const handleViewAllProperties = () => {
    setLocation("/properties");
  };

  const handleCreateMaintenanceRequest = () => {
    setShowAddMaintenance(true);
  };

  if (isLoading) {
    return (
      <div className="flex-1 overflow-auto">
        <DashboardHeader 
          title="Dashboard" 
          subtitle="Welcome back! Here's your property portfolio overview"
          onAddProperty={handleAddProperty}
        />
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="shadow-sm">
                <CardContent className="p-6">
                  <div className="animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                    <div className="h-8 bg-gray-200 rounded w-16"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const urgentTasksText = metrics?.urgentTasks ? `${metrics.urgentTasks} urgent require attention` : "";

  return (
    <div className="flex-1 overflow-auto">
      <DashboardHeader 
        title="Dashboard" 
        subtitle="Welcome back! Here's your property portfolio overview"
        onAddProperty={handleAddProperty}
      />
      
      <div className="p-8">
        {/* Metrics Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Properties"
            value={metrics?.totalProperties || 0}
            icon={Building}
            iconColor="text-blue-600"
            iconBgColor="bg-blue-100"
            testId="metric-total-properties"
          />
          
          <MetricCard
            title="Monthly Revenue"
            value={formatCurrency(metrics?.monthlyRevenue || 0)}
            icon={DollarSign}
            iconColor="text-green-600"
            iconBgColor="bg-green-100"
            testId="metric-monthly-revenue"
          />
          
          <MetricCard
            title="Occupancy Rate"
            value={`${metrics?.occupancyRate || 0}%`}
            icon={Clock}
            iconColor="text-green-600"
            iconBgColor="bg-green-100"
            testId="metric-occupancy-rate"
          />
          
          <MetricCard
            title="Pending Tasks"
            value={metrics?.pendingTasks || 0}
            icon={ClipboardList}
            iconColor="text-yellow-600"
            iconBgColor="bg-yellow-100"
            subtitle={urgentTasksText}
            testId="metric-pending-tasks"
          />
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Portfolio & Maintenance */}
          <div className="lg:col-span-2 space-y-8">
            {/* Property Portfolio Section */}
            <Card className="shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-semibold">Property Portfolio</CardTitle>
                <Button 
                  variant="ghost" 
                  onClick={handleViewAllProperties}
                  className="text-primary hover:text-primary/80 p-0"
                  data-testid="button-view-all-properties"
                >
                  View All
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </CardHeader>
              <CardContent>
                {properties && properties.length > 0 ? (
                  <div className="space-y-4">
                    {/* Properties will be listed here */}
                    {properties.map((property: any) => (
                      <div key={property.id} className="p-4 border rounded-lg">
                        <h3 className="font-medium">{property.name}</h3>
                        <p className="text-sm text-muted-foreground">{property.address}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <Building className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-medium mb-2">No properties yet</p>
                    <p className="text-sm">Add your first property to get started</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Maintenance Requests Section */}
            <Card className="shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-semibold">Maintenance Requests</CardTitle>
                <Button 
                  variant="ghost" 
                  onClick={handleCreateMaintenanceRequest}
                  className="text-primary hover:text-primary/80 p-0"
                  data-testid="button-new-request"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  New Request
                </Button>
              </CardHeader>
              <CardContent>
                {maintenanceRequests && maintenanceRequests.length > 0 ? (
                  <div className="space-y-4">
                    {maintenanceRequests.map((request: any) => (
                      <div key={request.id} className="p-4 border rounded-lg">
                        <h3 className="font-medium">{request.title}</h3>
                        <p className="text-sm text-muted-foreground">{request.description}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <Wrench className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-medium mb-2">No maintenance requests</p>
                    <p className="text-sm">All systems running smoothly</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Activity & Tasks */}
          <div className="space-y-8">
            {/* Recent Activity Section */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <History className="w-8 h-8 mx-auto mb-3 opacity-50" />
                  <p className="text-sm">No recent activity</p>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Tasks & Reminders Section */}
            <Card className="shadow-sm">
              <CardHeader>
                <div className="flex items-center">
                  <ClipboardCheck className="w-5 h-5 text-muted-foreground mr-2" />
                  <CardTitle className="text-lg font-semibold">Upcoming Tasks & Reminders</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ClipboardCheck className="w-6 h-6 text-gray-400" />
                  </div>
                  <p className="font-medium text-foreground mb-2">All tasks completed! Great job!</p>
                  <p className="text-sm text-muted-foreground">New tasks will appear here when information is missing</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <AddPropertyForm 
        open={showAddProperty} 
        onOpenChange={setShowAddProperty} 
      />
      
      <AddMaintenanceForm 
        open={showAddMaintenance} 
        onOpenChange={setShowAddMaintenance} 
      />
    </div>
  );
}
