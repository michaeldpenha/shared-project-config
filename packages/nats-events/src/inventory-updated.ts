import { Subjects } from './subjects';

export interface InventoryUpdatedEvent {
  subject: Subjects.INVENTORY_UPDATED;
  data: {
    productId: string;
    tenantId: string;
    qty: number;
  };
}