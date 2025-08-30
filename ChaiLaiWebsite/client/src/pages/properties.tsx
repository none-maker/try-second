import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { DashboardHeader } from "@/components/dashboard-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AddPropertyForm } from "@/components/forms/add-property-form";
import { Building, MapPin, Users } from "lucide-react";
import type { Property } from "@shared/schema";

export default function Properties() {
  const [showAddProperty, setShowAddProperty] = useState(false);
  
  const { data: properties, isLoading } = useQuery<Property[]>({
    queryKey: ["/api/properties"],
  });

  const handleAddProperty = () => {
    setShowAddProperty(true);
  };

  if (isLoading) {
    return (
      <div className="flex-1 overflow-auto">
        <DashboardHeader 
          title="Properties" 
          subtitle="Manage your property portfolio"
          onAddProperty={handleAddProperty}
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
        title="Properties" 
        subtitle="Manage your property portfolio"
        onAddProperty={handleAddProperty}
      />
      
      <div className="p-8">
        {properties && properties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => (
              <Card key={property.id} className="shadow-sm hover:shadow-md transition-shadow" data-testid={`card-property-${property.id}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2">
                      <Building className="w-5 h-5 text-primary" />
                      <CardTitle className="text-lg" data-testid={`text-property-name-${property.id}`}>
                        {property.name}
                      </CardTitle>
                    </div>
                    <Badge variant={property.status === 'active' ? 'default' : 'secondary'}>
                      {property.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-2">
                      <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                      <p className="text-sm text-muted-foreground" data-testid={`text-property-address-${property.id}`}>
                        {property.address}
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          {property.units} {property.units === 1 ? 'unit' : 'units'}
                        </span>
                      </div>
                      
                      {property.monthlyRent && (
                        <div className="text-right">
                          <p className="text-lg font-semibold text-foreground" data-testid={`text-property-rent-${property.id}`}>
                            ${parseFloat(property.monthlyRent).toLocaleString()}
                          </p>
                          <p className="text-xs text-muted-foreground">per month</p>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-xs">
                        {property.type}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Building className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-medium text-foreground mb-2">No properties yet</h3>
            <p className="text-muted-foreground mb-6">Add your first property to get started with managing your portfolio</p>
          </div>
        )}
        
        <AddPropertyForm 
          open={showAddProperty} 
          onOpenChange={setShowAddProperty} 
        />
      </div>
    </div>
  );
}
