import {
  users,
  properties,
  tenants,
  leases,
  maintenanceRequests,
  type User,
  type UpsertUser,
  type Property,
  type InsertProperty,
  type Tenant,
  type InsertTenant,
  type Lease,
  type InsertLease,
  type MaintenanceRequest,
  type InsertMaintenanceRequest,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, count, sum } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Property operations
  getProperties(userId: string): Promise<Property[]>;
  getProperty(id: string, userId: string): Promise<Property | undefined>;
  createProperty(property: InsertProperty, userId: string): Promise<Property>;
  updateProperty(id: string, property: Partial<InsertProperty>, userId: string): Promise<Property | undefined>;
  deleteProperty(id: string, userId: string): Promise<boolean>;
  
  // Tenant operations
  getTenants(userId: string): Promise<Tenant[]>;
  getTenant(id: string, userId: string): Promise<Tenant | undefined>;
  createTenant(tenant: InsertTenant, userId: string): Promise<Tenant>;
  updateTenant(id: string, tenant: Partial<InsertTenant>, userId: string): Promise<Tenant | undefined>;
  deleteTenant(id: string, userId: string): Promise<boolean>;
  
  // Lease operations
  getLeases(userId: string): Promise<Lease[]>;
  getLease(id: string, userId: string): Promise<Lease | undefined>;
  createLease(lease: InsertLease, userId: string): Promise<Lease>;
  updateLease(id: string, lease: Partial<InsertLease>, userId: string): Promise<Lease | undefined>;
  deleteLease(id: string, userId: string): Promise<boolean>;
  
  // Maintenance Request operations
  getMaintenanceRequests(userId: string): Promise<MaintenanceRequest[]>;
  getMaintenanceRequest(id: string, userId: string): Promise<MaintenanceRequest | undefined>;
  createMaintenanceRequest(request: InsertMaintenanceRequest, userId: string): Promise<MaintenanceRequest>;
  updateMaintenanceRequest(id: string, request: Partial<InsertMaintenanceRequest>, userId: string): Promise<MaintenanceRequest | undefined>;
  deleteMaintenanceRequest(id: string, userId: string): Promise<boolean>;
  
  // Dashboard metrics
  getDashboardMetrics(userId: string): Promise<{
    totalProperties: number;
    monthlyRevenue: number;
    occupancyRate: number;
    pendingTasks: number;
    urgentTasks: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async getProperties(userId: string): Promise<Property[]> {
    return await db.select().from(properties).where(eq(properties.userId, userId)).orderBy(desc(properties.createdAt));
  }

  async getProperty(id: string, userId: string): Promise<Property | undefined> {
    const [property] = await db.select().from(properties).where(and(eq(properties.id, id), eq(properties.userId, userId)));
    return property;
  }

  async createProperty(property: InsertProperty, userId: string): Promise<Property> {
    const [newProperty] = await db.insert(properties).values({ ...property, userId }).returning();
    return newProperty;
  }

  async updateProperty(id: string, property: Partial<InsertProperty>, userId: string): Promise<Property | undefined> {
    const [updatedProperty] = await db
      .update(properties)
      .set({ ...property, updatedAt: new Date() })
      .where(and(eq(properties.id, id), eq(properties.userId, userId)))
      .returning();
    return updatedProperty;
  }

  async deleteProperty(id: string, userId: string): Promise<boolean> {
    const result = await db.delete(properties).where(and(eq(properties.id, id), eq(properties.userId, userId)));
    return (result.rowCount || 0) > 0;
  }

  async getTenants(userId: string): Promise<Tenant[]> {
    return await db.select().from(tenants).where(eq(tenants.userId, userId)).orderBy(desc(tenants.createdAt));
  }

  async getTenant(id: string, userId: string): Promise<Tenant | undefined> {
    const [tenant] = await db.select().from(tenants).where(and(eq(tenants.id, id), eq(tenants.userId, userId)));
    return tenant;
  }

  async createTenant(tenant: InsertTenant, userId: string): Promise<Tenant> {
    const [newTenant] = await db.insert(tenants).values({ ...tenant, userId }).returning();
    return newTenant;
  }

  async updateTenant(id: string, tenant: Partial<InsertTenant>, userId: string): Promise<Tenant | undefined> {
    const [updatedTenant] = await db
      .update(tenants)
      .set({ ...tenant, updatedAt: new Date() })
      .where(and(eq(tenants.id, id), eq(tenants.userId, userId)))
      .returning();
    return updatedTenant;
  }

  async deleteTenant(id: string, userId: string): Promise<boolean> {
    const result = await db.delete(tenants).where(and(eq(tenants.id, id), eq(tenants.userId, userId)));
    return (result.rowCount || 0) > 0;
  }

  async getLeases(userId: string): Promise<Lease[]> {
    return await db.select().from(leases).where(eq(leases.userId, userId)).orderBy(desc(leases.createdAt));
  }

  async getLease(id: string, userId: string): Promise<Lease | undefined> {
    const [lease] = await db.select().from(leases).where(and(eq(leases.id, id), eq(leases.userId, userId)));
    return lease;
  }

  async createLease(lease: InsertLease, userId: string): Promise<Lease> {
    const [newLease] = await db.insert(leases).values({ ...lease, userId }).returning();
    return newLease;
  }

  async updateLease(id: string, lease: Partial<InsertLease>, userId: string): Promise<Lease | undefined> {
    const [updatedLease] = await db
      .update(leases)
      .set({ ...lease, updatedAt: new Date() })
      .where(and(eq(leases.id, id), eq(leases.userId, userId)))
      .returning();
    return updatedLease;
  }

  async deleteLease(id: string, userId: string): Promise<boolean> {
    const result = await db.delete(leases).where(and(eq(leases.id, id), eq(leases.userId, userId)));
    return (result.rowCount || 0) > 0;
  }

  async getMaintenanceRequests(userId: string): Promise<MaintenanceRequest[]> {
    return await db.select().from(maintenanceRequests).where(eq(maintenanceRequests.userId, userId)).orderBy(desc(maintenanceRequests.createdAt));
  }

  async getMaintenanceRequest(id: string, userId: string): Promise<MaintenanceRequest | undefined> {
    const [request] = await db.select().from(maintenanceRequests).where(and(eq(maintenanceRequests.id, id), eq(maintenanceRequests.userId, userId)));
    return request;
  }

  async createMaintenanceRequest(request: InsertMaintenanceRequest, userId: string): Promise<MaintenanceRequest> {
    const [newRequest] = await db.insert(maintenanceRequests).values({ ...request, userId }).returning();
    return newRequest;
  }

  async updateMaintenanceRequest(id: string, request: Partial<InsertMaintenanceRequest>, userId: string): Promise<MaintenanceRequest | undefined> {
    const [updatedRequest] = await db
      .update(maintenanceRequests)
      .set({ ...request, updatedAt: new Date() })
      .where(and(eq(maintenanceRequests.id, id), eq(maintenanceRequests.userId, userId)))
      .returning();
    return updatedRequest;
  }

  async deleteMaintenanceRequest(id: string, userId: string): Promise<boolean> {
    const result = await db.delete(maintenanceRequests).where(and(eq(maintenanceRequests.id, id), eq(maintenanceRequests.userId, userId)));
    return (result.rowCount || 0) > 0;
  }

  async getDashboardMetrics(userId: string): Promise<{
    totalProperties: number;
    monthlyRevenue: number;
    occupancyRate: number;
    pendingTasks: number;
    urgentTasks: number;
  }> {
    // Get total properties count
    const [propertiesCount] = await db
      .select({ count: count() })
      .from(properties)
      .where(eq(properties.userId, userId));

    // Get total monthly revenue from active leases
    const [revenueResult] = await db
      .select({ total: sum(leases.monthlyRent) })
      .from(leases)
      .where(and(eq(leases.userId, userId), eq(leases.status, "active")));

    // Get pending maintenance requests count
    const [pendingTasksResult] = await db
      .select({ count: count() })
      .from(maintenanceRequests)
      .where(and(eq(maintenanceRequests.userId, userId), eq(maintenanceRequests.status, "open")));

    // Get urgent maintenance requests count
    const [urgentTasksResult] = await db
      .select({ count: count() })
      .from(maintenanceRequests)
      .where(and(
        eq(maintenanceRequests.userId, userId), 
        eq(maintenanceRequests.status, "open"),
        eq(maintenanceRequests.priority, "urgent")
      ));

    // Calculate occupancy rate (active leases vs total properties)
    const [activeLeasesCount] = await db
      .select({ count: count() })
      .from(leases)
      .where(and(eq(leases.userId, userId), eq(leases.status, "active")));

    const totalProperties = propertiesCount.count || 0;
    const activeLeases = activeLeasesCount.count || 0;
    const occupancyRate = totalProperties > 0 ? Math.round((activeLeases / totalProperties) * 100) : 0;

    return {
      totalProperties,
      monthlyRevenue: parseFloat(revenueResult.total || "0"),
      occupancyRate,
      pendingTasks: pendingTasksResult.count || 0,
      urgentTasks: urgentTasksResult.count || 0,
    };
  }
}

export const storage = new DatabaseStorage();
