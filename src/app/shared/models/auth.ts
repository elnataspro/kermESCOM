export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;       // "Login successful"
  token: string;         // session token
  user_id: number;       // 6
}

export interface SignupPayload {
  email: string; password: string; name: string;
  paternal: string; maternal: string; phone: number;
}
export interface SignupResponse { message: string; }

export interface LoginPayload {
  email: string; password: string;
  // Por si tu /login también acepta los extras, déjalos opcionales:
  name?: string; paternal?: string; maternal?: string; phone?: number;
}
export interface LoginResponse {
  message: string; token: string; user_id: number;
}