import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { TicketsFetch } from '../../../../core/services/tickets.fetch';

@Component({
  selector: 'app-ticket-create',
  templateUrl: './ticket-create.component.html',
  styleUrls: ['./ticket-create.component.scss']
})
export class TicketCreateComponent implements OnInit {
  sending = false; productId!: number;
  form = this.fb.group({
    requester_name: ['', [Validators.required, Validators.minLength(3)]],
    phone_number:   ['', [Validators.required, Validators.minLength(8)]],
    amount:         [1, [Validators.required, Validators.min(1), Validators.max(5)]],
    delivery_mode:  ['pickup', Validators.required],
    classroom:      [''],
    directions:     ['']
  });
  constructor(private fb: FormBuilder, private route: ActivatedRoute, private tickets: TicketsFetch) {}

  ngOnInit(): void {
    this.productId = Number(this.route.snapshot.queryParamMap.get('product_id') || 0);
    this.form.get('delivery_mode')!.valueChanges.subscribe(mode => {
      const ctrl = this.form.get('classroom')!;
      if (mode === 'classroom') ctrl.addValidators([Validators.required]); else ctrl.clearValidators();
      ctrl.updateValueAndValidity();
    });
  }

  async submit() {
    if (this.form.invalid || !this.productId) return;
    this.sending = true;
    try {
      const { ticket, guest_token } =
        await this.tickets.create({ product_id: this.productId, ...(this.form.value as any) });
      localStorage.setItem('guest_token', guest_token.token);
      alert(`Ticket #${ticket.ticket_id} creado. ¡Gracias!`);
    } catch (e:any) {
      alert(e?.payload?.error?.message || 'No se pudo crear el ticket');
    } finally {
      this.sending = false;
    }
  }
}
