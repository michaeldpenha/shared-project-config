import { Subjects } from './subjects';

export interface UserCreatedEvent {
  subject: Subjects.USER_CREATED;
  data: {
    userId: string;
    tenantId: string;
    email: string;
  };
}