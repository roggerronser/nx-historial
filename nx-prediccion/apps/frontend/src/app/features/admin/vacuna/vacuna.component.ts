import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { VacunaService, Vacuna } from '../../../core/services/vacuna.service';
import { TipoVacunaService, TipoVacuna } from '../../../core/services/tipo-vacuna.service';
import { PacienteService, Paciente } from '../../../core/services/paciente.service';
import { ClienteService, Cliente } from '../../../core/services/cliente.service';
import { VacunaEditAddComponent } from './vacuna-edit-add/vacuna-edit-add.component';
import { AlertaComponent } from '../../../shared/components/alerta/alerta.component';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';


@Component({
  selector: 'app-vacuna',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    VacunaEditAddComponent,
    AlertaComponent,MatButtonToggleModule,
    MatFormFieldModule, MatInputModule,

  ],
  providers: [DatePipe],
  templateUrl: './vacuna.component.html',
  styleUrls: ['./vacuna.component.scss'],
})
export class VacunaComponent implements OnInit {
  private vacunaService = inject(VacunaService);
  private tipoVacunaService = inject(TipoVacunaService);
  private pacienteService = inject(PacienteService);
  private clienteService = inject(ClienteService);
  private dialog = inject(MatDialog);
  private datePipe = inject(DatePipe);

  vacunas = signal<Vacuna[]>([]);
  tiposVacuna: TipoVacuna[] = [];
  pacientes: Paciente[] = [];
  clientes: Cliente[] = [];
  filtro = signal<string>('');
  expandedVacuna = signal<Vacuna | null>(null);

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.vacunaService.getAll().subscribe(v => this.vacunas.set(v));
    this.tipoVacunaService.getAll().subscribe(t => this.tiposVacuna = t);
    this.pacienteService.getAll().subscribe(p => this.pacientes = p);
    this.clienteService.getAll().subscribe(c => this.clientes = c);
  }

  vacunasFiltradas(): Vacuna[] {
    const text = this.filtro().toLowerCase();
    return this.vacunas().filter(v => {
      const paciente = this.getPacienteNombre(v.id_paciente).toLowerCase();
      const dueno = this.getDuenoNombre(v.id_paciente).toLowerCase();
      const aplicacion = v.aplicacion_vacuna.toLowerCase();
      const enfermedad = v.enfermedad_vacuna.toLowerCase();
      const estado = this.getEstadoTexto(v).toLowerCase();
      return aplicacion.includes(text) || enfermedad.includes(text) || paciente.includes(text) || dueno.includes(text) || estado.includes(text);
    });
  }

  formatDate(fecha: Date | string): string {
    return this.datePipe.transform(fecha, 'dd/MM/yyyy') || '';
  }

  toggleExpand(v: Vacuna): void {
    this.expandedVacuna.set(this.expandedVacuna() === v ? null : v);
  }

  isExpanded(v: Vacuna): boolean {
    return this.expandedVacuna() === v;
  }

  // -------- CAMBIO DE ESTADO CON ALERTA --------
  cambiarEstado(v: Vacuna): void {
    let mensaje = '';
    if (v.estado_vacuna === 1) mensaje = '¿Deseas marcar esta vacuna como pendiente?';
    else if (v.estado_vacuna === 3) mensaje = 'La vacuna está vencida. ¿Deseas marcarla como aplicada?';
    else mensaje = '¿Deseas marcar esta vacuna como aplicada?';

    const dialogRef = this.dialog.open(AlertaComponent, { width: '350px', data: { mensaje } });
    dialogRef.afterClosed().subscribe(confirmado => {
      if (!confirmado) return;

      const nuevaVacuna = { ...v };
      nuevaVacuna.estado_vacuna = (v.estado_vacuna === 1) ? 0 : 1;

      this.vacunaService.update(nuevaVacuna);
      this.vacunaService.getAll().subscribe(vs => this.vacunas.set(vs));
    });
  }

  eliminarVacuna(id: number): void {
    const dialogRef = this.dialog.open(AlertaComponent, { width: '350px', data: { mensaje: '¿Seguro que deseas eliminar esta vacuna?' } });
    dialogRef.afterClosed().subscribe(confirmado => {
      if (confirmado) {
        this.vacunaService.delete(id);
        this.vacunaService.getAll().subscribe(vs => this.vacunas.set(vs));
      }
    });
  }

  agregarVacuna(): void {
    const dialogRef = this.dialog.open(VacunaEditAddComponent, { width: '600px' });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.vacunaService.add(result);
        this.vacunaService.getAll().subscribe(vs => this.vacunas.set(vs));
      }
    });
  }

  editarVacuna(v: Vacuna): void {
    const dialogRef = this.dialog.open(VacunaEditAddComponent, { width: '600px', data: { vacuna: v } });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.vacunaService.update(result);
        this.vacunaService.getAll().subscribe(vs => this.vacunas.set(vs));
      }
    });
  }

  getTipoVacunaNombre(ids: number[]): string {
    return ids.map(id => this.tiposVacuna.find(t => t.id_tipo_vacuna === id)?.tipo_vacuna || 'Desconocido').join(', ');
  }

  getPacienteNombre(id: number): string {
    return this.pacientes.find(p => p.id_paciente === id)?.paciente || 'Desconocido';
  }

  getDuenoNombre(id_paciente: number): string {
    const paciente = this.pacientes.find(p => p.id_paciente === id_paciente);
    if (!paciente) return 'Sin dueño';
    const cliente = this.clientes.find(c => c.id_cliente === paciente.id_cliente);
    return cliente ? `${cliente.nombres} ${cliente.apellidos}` : 'Sin cliente';
  }

  getEstadoTexto(v: Vacuna): string {
    switch (v.estado_vacuna) {
      case 1: return 'Aplicada';
      case 3: return 'Vencida';
      default: return 'Pendiente';
    }
  }

  getEstadoColor(v: Vacuna): string {
    switch (v.estado_vacuna) {
      case 1: return '#800080';
      case 3: return '#9e9e9e';
      default: return '#dc9028';
    }
  }
}
