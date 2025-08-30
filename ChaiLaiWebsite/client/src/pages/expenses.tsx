import { DashboardHeader } from "@/components/dashboard-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingDown, Plus, DollarSign, Calendar } from "lucide-react";

export default function Expenses() {
  const handleAddExpense = () => {
    // TODO: Open add expense modal/form
    console.log("Add new expense");
  };

  return (
    <div className="flex-1 overflow-auto">
      <DashboardHeader 
        title="Expenses" 
        subtitle="Track property expenses and operational costs"
      />
      
      <div className="p-8">
        <div className="mb-6">
          <Button onClick={handleAddExpense} data-testid="button-add-expense">
            <Plus className="w-4 h-4 mr-2" />
            Add Expense
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <TrendingDown className="w-5 h-5 text-red-600" />
                <CardTitle className="text-lg">This Month</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">$0</p>
              <p className="text-sm text-muted-foreground mt-1">Total expenses</p>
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
              <p className="text-sm text-muted-foreground mt-1">Annual expenses</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <DollarSign className="w-5 h-5 text-orange-600" />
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
            <CardTitle className="text-lg font-semibold">Expense History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-16">
              <TrendingDown className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-medium text-foreground mb-2">No expense records yet</h3>
              <p className="text-muted-foreground mb-6">Start tracking your property expenses and operational costs</p>
              <Button onClick={handleAddExpense} data-testid="button-add-expense-empty">
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Expense Entry
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}