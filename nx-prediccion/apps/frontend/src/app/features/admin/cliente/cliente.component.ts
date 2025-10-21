import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal, computed, EventEmitter, Output } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { ClienteService, Cliente } from '../../../core/services/cliente.service';
import { AddClienteDialogComponent } from './add-cliente-dialog/add-cliente-dialog.component';
import { AlertaComponent } from '../../../shared/components/alerta/alerta.component';

@Component({
  selector: 'app-cliente',
  imports: [
    CommonModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    FormsModule,
    AddClienteDialogComponent,
    AlertaComponent,
  ],
  templateUrl: './cliente.component.html',
  styleUrls: ['./cliente.component.scss'],
})
export class ClienteComponent implements OnInit {
  @Output() clienteSeleccionado = new EventEmitter<Cliente>();

  private clienteService = inject(ClienteService);
  private dialog = inject(MatDialog);

  displayedColumns = ['id_cliente', 'nombres', 'apellidos', 'direccion', 'telefono', 'acciones'];

  clientes = signal<Cliente[]>([]);
  filtro = signal<string>('');

  clientesFiltrados = computed(() => {
    const texto = this.filtro().toLowerCase();
    return this.clientes().filter(c =>
      c.nombres.toLowerCase().includes(texto) ||
      c.apellidos.toLowerCase().includes(texto)
    );
  });

  ngOnInit(): void {
    this.clienteService.getAll().subscribe(data => this.clientes.set(data));
  }

  abrirDialogAgregar(): void {
    const ref = this.dialog.open(AddClienteDialogComponent, { width: '400px' });
    ref.afterClosed().subscribe((nuevo: Cliente) => {
      if (nuevo) {
        this.clienteService.add(nuevo);
        this.clienteService.getAll().subscribe(data => this.clientes.set(data));
      }
    });
  }

  eliminar(id: number): void {
    const ref = this.dialog.open(AlertaComponent, {
      width: '350px',
      data: { mensaje: '¿Seguro que deseas eliminar este cliente?' },
    });

    ref.afterClosed().subscribe(confirmado => {
      if (confirmado) {
        this.clienteService.delete(id);
        this.clienteService.getAll().subscribe(data => this.clientes.set(data));
      }
    });
  }

  verDetalle(cliente: Cliente) {
    this.clienteSeleccionado.emit(cliente);
  }
}
