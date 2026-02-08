export interface IOrganization {
  id: string;
  name: string;
  parentId: string | null; // null for root orgs (2-level hierarchy)
  createdAt: Date;
  updatedAt: Date;
}
