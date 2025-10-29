import { Injectable } from '@angular/core';
import { ApiFetch } from '../http/api-fetch.service';
import { CreateTicketPayload, CreateTicketResponse } from '../../shared/models/ticket';

@Injectable({ providedIn: 'root' })
export class TicketsFetch {
  constructor(private api: ApiFetch) {}

  async create(payload: CreateTicketPayload): Promise<CreateTicketResponse> {
    return this.api.post<CreateTicketResponse>('/tickets', payload);
  }
}
