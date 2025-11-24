import type { BaseEntity } from "@/types/entities";

export interface User extends BaseEntity {
  name: string;
  email: string;
}

export interface SignIn_Request {
  email: string;
  password: string;
}

export interface SignUp_Request {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}
