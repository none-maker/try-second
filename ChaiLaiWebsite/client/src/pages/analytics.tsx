import { DashboardHeader } from "@/components/dashboard-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, TrendingUp, PieChart, Activity, Calendar, Download } from "lucide-react";

export default function Analytics() {
  const handleExportReport = () => {
    // TODO: Export analytics report
    console.log("Export analytics report");
  };

  const handleGenerateReport = () => {
    // TODO: Generate custom report
    console.log("Generate custom report");
  };

  return (
    <div className="flex-1 overflow-auto">
      <DashboardHeader 
        title="Analytics" 
        subtitle="Property performance insights and reports"
      />
      
      <div className="p-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <Button onClick={handleGenerateReport} data-testid="button-generate-report">
            <BarChart3 className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
          
          <Button variant="outline" onClick={handleExportReport} data-testid="button-export-report">
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <CardTitle className="text-lg">Revenue Growth</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">0%</p>
              <p className="text-sm text-muted-foreground mt-1">Month over month</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <Activity className="w-5 h-5 text-blue-600" />
                <CardTitle className="text-lg">Occupancy Rate</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">0%</p>
              <p className="text-sm text-muted-foreground mt-1">Current occupancy</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <PieChart className="w-5 h-5 text-purple-600" />
                <CardTitle className="text-lg">Expense Ratio</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">0%</p>
              <p className="text-sm text-muted-foreground mt-1">Of total revenue</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                <CardTitle className="text-lg">Avg. Lease Length</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">0</p>
              <p className="text-sm text-muted-foreground mt-1">Months average</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Revenue Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-16">
                <BarChart3 className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-lg font-medium text-foreground mb-2">No revenue data yet</h3>
                <p className="text-muted-foreground">Start adding properties and leases to see trends</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Property Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-16">
                <PieChart className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-lg font-medium text-foreground mb-2">No performance data yet</h3>
                <p className="text-muted-foreground">Analytics will appear as you manage properties</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-16">
              <Activity className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-medium text-foreground mb-2">No activity to analyze</h3>
              <p className="text-muted-foreground mb-6">Start managing properties to see detailed analytics</p>
              <Button onClick={handleGenerateReport} data-testid="button-generate-report-empty">
                <BarChart3 className="w-4 h-4 mr-2" />
                Generate Your First Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}