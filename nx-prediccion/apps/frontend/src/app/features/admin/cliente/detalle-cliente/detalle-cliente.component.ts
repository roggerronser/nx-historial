import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, OnChanges, SimpleChanges, inject, signal, computed } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { PacienteService, Paciente } from 'apps/frontend/src/app/core/services/paciente.service';


@Component({
  selector: 'app-detalle-cliente',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatIconModule, MatButtonModule],
  templateUrl: './detalle-cliente.component.html',
  styleUrls: ['./detalle-cliente.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DetalleClienteComponent implements OnChanges {
  @Input() cliente: any; // Cliente seleccionado

  private pacienteService = inject(PacienteService);

  pacientes = signal<Paciente[]>([]);
  pacientesFiltrados = computed(() => this.pacientes());

  displayedColumns = ['id_paciente', 'paciente', 'especie', 'raza', 'sexo', 'acciones'];

  ngOnChanges(changes: SimpleChanges) {
    if (changes['cliente'] && this.cliente) {
      this.pacienteService.getAll().subscribe(data => {
        const filtrados = data.filter(p => p.id_cliente === this.cliente.id_cliente);
        this.pacientes.set(filtrados);
      });
    }
  }

  eliminarPaciente(id: number) {
    if (confirm('¿Seguro que deseas eliminar este paciente?')) {
      this.pacienteService.delete(id);
      this.pacientes.set(this.pacientes().filter(p => p.id_paciente !== id));
    }
  }
}
