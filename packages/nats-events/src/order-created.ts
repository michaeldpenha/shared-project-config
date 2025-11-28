import { Subjects } from './subjects';

export interface OrderCreatedEvent {
  subject: Subjects.ORDER_CREATED;
  data: {
    orderId: string;
    userId: string;
    tenantId: string;
    total: number;
  };
}