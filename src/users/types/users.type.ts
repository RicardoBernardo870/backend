import { Request } from 'express';

interface AuthenticatedRequest extends Request {
  user: {
    userId: string; // or number, depending on your JWT payload
    username?: string;
    // add any other fields you include in your JWT
  };
}
export type { AuthenticatedRequest };
