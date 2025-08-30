import { DashboardHeader } from "@/components/dashboard-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Upload, Plus, Download, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Documents() {
  const handleUploadDocument = () => {
    // TODO: Open document upload modal/form
    console.log("Upload new document");
  };

  const handleSearch = () => {
    // TODO: Implement document search
    console.log("Search documents");
  };

  return (
    <div className="flex-1 overflow-auto">
      <DashboardHeader 
        title="Documents" 
        subtitle="Manage property documents and files"
      />
      
      <div className="p-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <Button onClick={handleUploadDocument} data-testid="button-upload-document">
            <Upload className="w-4 h-4 mr-2" />
            Upload Document
          </Button>
          
          <div className="flex gap-2 flex-1 max-w-md">
            <Input 
              placeholder="Search documents..." 
              data-testid="input-search-documents"
            />
            <Button variant="outline" onClick={handleSearch} data-testid="button-search-documents">
              <Search className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-blue-600" />
                <CardTitle className="text-lg">Total Documents</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">0</p>
              <p className="text-sm text-muted-foreground mt-1">Files stored</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-green-600" />
                <CardTitle className="text-lg">Leases</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">0</p>
              <p className="text-sm text-muted-foreground mt-1">Lease documents</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-purple-600" />
                <CardTitle className="text-lg">Contracts</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">0</p>
              <p className="text-sm text-muted-foreground mt-1">Contract files</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-orange-600" />
                <CardTitle className="text-lg">Other Files</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">0</p>
              <p className="text-sm text-muted-foreground mt-1">Miscellaneous</p>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Document Library</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-16">
              <FileText className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-medium text-foreground mb-2">No documents uploaded yet</h3>
              <p className="text-muted-foreground mb-6">Start organizing your property documents and files</p>
              <Button onClick={handleUploadDocument} data-testid="button-upload-document-empty">
                <Upload className="w-4 h-4 mr-2" />
                Upload Your First Document
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}