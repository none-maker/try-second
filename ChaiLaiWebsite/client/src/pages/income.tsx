import { DashboardHeader } from "@/components/dashboard-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, Plus, DollarSign, Calendar } from "lucide-react";

export default function Income() {
  const handleAddIncome = () => {
    // TODO: Open add income modal/form
    console.log("Add new income");
  };

  return (
    <div className="flex-1 overflow-auto">
      <DashboardHeader 
        title="Income" 
        subtitle="Track rental income and revenue streams"
      />
      
      <div className="p-8">
        <div className="mb-6">
          <Button onClick={handleAddIncome} data-testid="button-add-income">
            <Plus className="w-4 h-4 mr-2" />
            Add Income
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <CardTitle className="text-lg">This Month</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">$0</p>
              <p className="text-sm text-muted-foreground mt-1">Total income</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                <CardTitle className="text-lg">This Year</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">$0</p>
              <p className="text-sm text-muted-foreground mt-1">Annual income</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <DollarSign className="w-5 h-5 text-purple-600" />
                <CardTitle className="text-lg">Average Monthly</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">$0</p>
              <p className="text-sm text-muted-foreground mt-1">Per month</p>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Income History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-16">
              <TrendingUp className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-medium text-foreground mb-2">No income records yet</h3>
              <p className="text-muted-foreground mb-6">Start tracking your rental income and revenue streams</p>
              <Button onClick={handleAddIncome} data-testid="button-add-income-empty">
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Income Entry
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}