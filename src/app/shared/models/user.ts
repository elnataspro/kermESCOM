export type Role = 'seller' | 'admin';

/** Usuario autenticado (vendedor/admin) */
export interface User {
  user_id: number;
  email: string;
  name: string;
  role: Role;
  /** Viene como 0/1 del backend; úsalo como boolean en la UI */
  can_operate: 0 | 1 | boolean;
}

/** Payloads y respuestas de auth */
export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  phone_number?: string;
}
export interface LoginPayload {
  email: string;
  password: string;
}
export interface LoginResponse {
  token: string;
  user: User;
}
export interface MeResponse {
  user: User;
}

/** Payload EXACTO que espera tu backend para /signup */
export interface SignupPayload {
  email: string;
  password: string;
  name: string;
  paternal: string;
  maternal: string;
  phone: number; // el backend lo quiere numérico
}

/** Respuesta esperada */
export interface SignupResponse {
  message: string; // "Signup successful"
}

export interface SignupPayload {
  email: string;
  password: string;
  name: string;
  paternal: string;
  maternal: string;
  phone: number; // el backend lo quiere numérico
}

export interface SignupResponse {
  message: string; // "Signup successful"
}

