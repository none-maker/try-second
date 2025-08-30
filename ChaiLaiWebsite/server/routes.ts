import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertPropertySchema, 
  insertTenantSchema, 
  insertLeaseSchema, 
  insertMaintenanceRequestSchema 
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Dashboard metrics
  app.get("/api/dashboard/metrics", async (req, res) => {
    try {
      // For now, use a mock user ID. In production, this would come from authentication
      const userId = "mock-user-id";
      const metrics = await storage.getDashboardMetrics(userId);
      res.json(metrics);
    } catch (error) {
      console.error("Error fetching dashboard metrics:", error);
      res.status(500).json({ message: "Failed to fetch dashboard metrics" });
    }
  });

  // Properties routes
  app.get("/api/properties", async (req, res) => {
    try {
      const userId = "mock-user-id";
      const properties = await storage.getProperties(userId);
      res.json(properties);
    } catch (error) {
      console.error("Error fetching properties:", error);
      res.status(500).json({ message: "Failed to fetch properties" });
    }
  });

  app.get("/api/properties/:id", async (req, res) => {
    try {
      const userId = "mock-user-id";
      const property = await storage.getProperty(req.params.id, userId);
      if (!property) {
        return res.status(404).json({ message: "Property not found" });
      }
      res.json(property);
    } catch (error) {
      console.error("Error fetching property:", error);
      res.status(500).json({ message: "Failed to fetch property" });
    }
  });

  app.post("/api/properties", async (req, res) => {
    try {
      const userId = "mock-user-id";
      const propertyData = insertPropertySchema.parse(req.body);
      const property = await storage.createProperty(propertyData, userId);
      res.status(201).json(property);
    } catch (error) {
      console.error("Error creating property:", error);
      res.status(400).json({ message: "Failed to create property" });
    }
  });

  app.put("/api/properties/:id", async (req, res) => {
    try {
      const userId = "mock-user-id";
      const propertyData = insertPropertySchema.partial().parse(req.body);
      const property = await storage.updateProperty(req.params.id, propertyData, userId);
      if (!property) {
        return res.status(404).json({ message: "Property not found" });
      }
      res.json(property);
    } catch (error) {
      console.error("Error updating property:", error);
      res.status(400).json({ message: "Failed to update property" });
    }
  });

  app.delete("/api/properties/:id", async (req, res) => {
    try {
      const userId = "mock-user-id";
      const success = await storage.deleteProperty(req.params.id, userId);
      if (!success) {
        return res.status(404).json({ message: "Property not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting property:", error);
      res.status(500).json({ message: "Failed to delete property" });
    }
  });

  // Tenants routes
  app.get("/api/tenants", async (req, res) => {
    try {
      const userId = "mock-user-id";
      const tenants = await storage.getTenants(userId);
      res.json(tenants);
    } catch (error) {
      console.error("Error fetching tenants:", error);
      res.status(500).json({ message: "Failed to fetch tenants" });
    }
  });

  app.post("/api/tenants", async (req, res) => {
    try {
      const userId = "mock-user-id";
      const tenantData = insertTenantSchema.parse(req.body);
      const tenant = await storage.createTenant(tenantData, userId);
      res.status(201).json(tenant);
    } catch (error) {
      console.error("Error creating tenant:", error);
      res.status(400).json({ message: "Failed to create tenant" });
    }
  });

  // Leases routes
  app.get("/api/leases", async (req, res) => {
    try {
      const userId = "mock-user-id";
      const leases = await storage.getLeases(userId);
      res.json(leases);
    } catch (error) {
      console.error("Error fetching leases:", error);
      res.status(500).json({ message: "Failed to fetch leases" });
    }
  });

  app.post("/api/leases", async (req, res) => {
    try {
      const userId = "mock-user-id";
      const leaseData = insertLeaseSchema.parse(req.body);
      const lease = await storage.createLease(leaseData, userId);
      res.status(201).json(lease);
    } catch (error) {
      console.error("Error creating lease:", error);
      res.status(400).json({ message: "Failed to create lease" });
    }
  });

  // Maintenance requests routes
  app.get("/api/maintenance-requests", async (req, res) => {
    try {
      const userId = "mock-user-id";
      const requests = await storage.getMaintenanceRequests(userId);
      res.json(requests);
    } catch (error) {
      console.error("Error fetching maintenance requests:", error);
      res.status(500).json({ message: "Failed to fetch maintenance requests" });
    }
  });

  app.post("/api/maintenance-requests", async (req, res) => {
    try {
      const userId = "mock-user-id";
      const requestData = insertMaintenanceRequestSchema.parse(req.body);
      const request = await storage.createMaintenanceRequest(requestData, userId);
      res.status(201).json(request);
    } catch (error) {
      console.error("Error creating maintenance request:", error);
      res.status(400).json({ message: "Failed to create maintenance request" });
    }
  });

  app.put("/api/maintenance-requests/:id", async (req, res) => {
    try {
      const userId = "mock-user-id";
      const requestData = insertMaintenanceRequestSchema.partial().parse(req.body);
      const request = await storage.updateMaintenanceRequest(req.params.id, requestData, userId);
      if (!request) {
        return res.status(404).json({ message: "Maintenance request not found" });
      }
      res.json(request);
    } catch (error) {
      console.error("Error updating maintenance request:", error);
      res.status(400).json({ message: "Failed to update maintenance request" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
