import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { DashboardHeader } from "@/components/dashboard-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AddTenantForm } from "@/components/forms/add-tenant-form";
import { Users, Mail, Phone, Plus } from "lucide-react";
import type { Tenant } from "@shared/schema";

export default function Tenants() {
  const [showAddTenant, setShowAddTenant] = useState(false);
  
  const { data: tenants, isLoading } = useQuery<Tenant[]>({
    queryKey: ["/api/tenants"],
  });

  const handleAddTenant = () => {
    setShowAddTenant(true);
  };

  if (isLoading) {
    return (
      <div className="flex-1 overflow-auto">
        <DashboardHeader 
          title="Tenants" 
          subtitle="Manage your tenant relationships"
        />
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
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
        title="Tenants" 
        subtitle="Manage your tenant relationships"
      />
      
      <div className="p-8">
        <div className="mb-6">
          <Button onClick={handleAddTenant} data-testid="button-add-tenant">
            <Plus className="w-4 h-4 mr-2" />
            Add Tenant
          </Button>
        </div>

        {tenants && tenants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tenants.map((tenant) => (
              <Card key={tenant.id} className="shadow-sm hover:shadow-md transition-shadow" data-testid={`card-tenant-${tenant.id}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg" data-testid={`text-tenant-name-${tenant.id}`}>
                      {tenant.firstName} {tenant.lastName}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {tenant.email && (
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground" data-testid={`text-tenant-email-${tenant.id}`}>
                          {tenant.email}
                        </p>
                      </div>
                    )}
                    
                    {tenant.phone && (
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground" data-testid={`text-tenant-phone-${tenant.id}`}>
                          {tenant.phone}
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Users className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-medium text-foreground mb-2">No tenants yet</h3>
            <p className="text-muted-foreground mb-6">Add your first tenant to start managing tenant relationships</p>
          </div>
        )}
        
        <AddTenantForm 
          open={showAddTenant} 
          onOpenChange={setShowAddTenant} 
        />
      </div>
    </div>
  );
}
