import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { DashboardHeader } from "@/components/dashboard-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AddLeaseForm } from "@/components/forms/add-lease-form";
import { File, Calendar, DollarSign, Plus } from "lucide-react";
import type { Lease } from "@shared/schema";

export default function Leases() {
  const [showAddLease, setShowAddLease] = useState(false);
  
  const { data: leases, isLoading } = useQuery<Lease[]>({
    queryKey: ["/api/leases"],
  });

  const handleAddLease = () => {
    setShowAddLease(true);
  };

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString();
  };

  const formatCurrency = (amount: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(parseFloat(amount));
  };

  if (isLoading) {
    return (
      <div className="flex-1 overflow-auto">
        <DashboardHeader 
          title="Leases" 
          subtitle="Manage lease agreements and terms"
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
        title="Leases" 
        subtitle="Manage lease agreements and terms"
      />
      
      <div className="p-8">
        <div className="mb-6">
          <Button onClick={handleAddLease} data-testid="button-add-lease">
            <Plus className="w-4 h-4 mr-2" />
            Add Lease
          </Button>
        </div>

        {leases && leases.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {leases.map((lease) => (
              <Card key={lease.id} className="shadow-sm hover:shadow-md transition-shadow" data-testid={`card-lease-${lease.id}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2">
                      <File className="w-5 h-5 text-primary" />
                      <CardTitle className="text-lg" data-testid={`text-lease-property-${lease.id}`}>
                        Lease Agreement
                      </CardTitle>
                    </div>
                    <Badge variant={lease.status === 'active' ? 'default' : 'secondary'}>
                      {lease.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <DollarSign className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Monthly Rent</span>
                      </div>
                      <span className="font-semibold" data-testid={`text-lease-rent-${lease.id}`}>
                        {formatCurrency(lease.monthlyRent)}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">
                        {formatDate(lease.startDate)} - {formatDate(lease.endDate)}
                      </span>
                    </div>
                    
                    {lease.deposit && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Security Deposit</span>
                        <span className="text-sm font-medium" data-testid={`text-lease-deposit-${lease.id}`}>
                          {formatCurrency(lease.deposit)}
                        </span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <File className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-medium text-foreground mb-2">No leases yet</h3>
            <p className="text-muted-foreground mb-6">Create your first lease agreement to start managing tenant contracts</p>
          </div>
        )}
        
        <AddLeaseForm 
          open={showAddLease} 
          onOpenChange={setShowAddLease} 
        />
      </div>
    </div>
  );
}
