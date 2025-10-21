import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { VacunaService, Vacuna } from 'apps/frontend/src/app/core/services/vacuna.service';
import { PacienteService, Paciente } from 'apps/frontend/src/app/core/services/paciente.service';
import { ClienteService, Cliente } from 'apps/frontend/src/app/core/services/cliente.service';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.scss'],
})
export class InicioComponent implements OnInit {
  private vacunaService = inject(VacunaService);
  private pacienteService = inject(PacienteService);
  private clienteService = inject(ClienteService);

  vacunas = signal<Vacuna[]>([]);
  pacientes = signal<Paciente[]>([]);
  clientes = signal<Cliente[]>([]);

  ngOnInit() {
    this.vacunaService.getAll().subscribe(v => this.vacunas.set(v));
    this.pacienteService.getAll().subscribe(p => this.pacientes.set(p));
    this.clienteService.getAll().subscribe(c => this.clientes.set(c));
  }

  getPacienteNombre(id: number) {
    const p = this.pacientes().find(x => x.id_paciente === id);
    return p ? p.paciente : '—';
  }

  getClienteNombre(id_paciente: number) {
    const p = this.pacientes().find(x => x.id_paciente === id_paciente);
    const c = this.clientes().find(x => x.id_cliente === p?.id_cliente);
    return c ? `${c.nombres} ${c.apellidos}` : '—';
  }
}
