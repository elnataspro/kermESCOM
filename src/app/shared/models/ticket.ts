export type DeliveryMode = 'pickup' | 'classroom';
export type TicketStatus  = 'open' | 'confirmed' | 'fulfilled' | 'canceled';

/** Ticket creado por un comprador (guest) */
export interface Ticket {
  ticket_id: number;
  product_id: number;
  requester_name: string;
  phone_number: string;
  amount: number;                 // 1..5
  delivery_mode: DeliveryMode;
  classroom?: string | null;
  directions?: string | null;
  status: TicketStatus;
  created_at?: string;            // ISO
}

/** Token opaco para que el guest consulte su ticket */
export interface GuestToken {
  token: string;
  ticket_id: number;
  expires_at?: string | null;
}

/** Payload para crear ticket (request) */
export interface CreateTicketPayload {
  product_id: number;
  requester_name: string;
  phone_number: string;
  amount: number;
  delivery_mode: DeliveryMode;
  classroom?: string;
  directions?: string;
}

/** Respuesta de creación de ticket */
export interface CreateTicketResponse {
  ticket: Ticket;
  guest_token: GuestToken;
}
