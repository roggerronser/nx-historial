import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Cliente } from 'apps/frontend/src/app/core/services/cliente.service';
import { AlertaComponent } from 'apps/frontend/src/app/shared/components/alerta/alerta.component';

@Component({
  selector: 'app-add-cliente-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    AlertaComponent,
  ],
  templateUrl: './add-cliente-dialog.component.html',
  styleUrls: ['./add-cliente-dialog.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddClienteDialogComponent {
  private dialog = inject(MatDialog);
  private ref = inject(MatDialogRef<AddClienteDialogComponent>);

  // ✅ Signal con los datos del cliente
  cliente = signal<Cliente>({
    id_cliente: 0,
    nombres: '',
    apellidos: '',
    direccion: '',
    telefono: 0,
  });

  // ✅ Actualiza el campo de forma reactiva
  actualizarCampo(campo: keyof Cliente, event: Event) {
    const valor = (event.target as HTMLInputElement).value;
    this.cliente.update(c => ({ ...c, [campo]: campo === 'telefono' ? +valor : valor }));
  }

  // ❌ Cancelar
  cancelar() {
    this.ref.close();
  }

  // ✅ Guardar con validación y confirmación
  guardar() {
    const c = this.cliente();

    // Verifica campos vacíos
    if (!c.nombres || !c.apellidos || !c.direccion || !c.telefono) {
      this.dialog.open(AlertaComponent, {
        data: { mensaje: '⚠️ Por favor, completa todos los campos antes de guardar.' },
        width: '350px',
      });
      return;
    }

    // Abre confirmación
    const confirmDialog = this.dialog.open(AlertaComponent, {
      data: { mensaje: '¿Deseas guardar este cliente?' },
      width: '350px',
    });

    confirmDialog.afterClosed().subscribe(confirmado => {
      if (confirmado) {
        // ✅ Confirmado → cierra y envía datos
        this.ref.close(this.cliente());
      } else {
        // ❌ Cancelado → se queda en el formulario
        console.log('Operación cancelada');
      }
    });
  }
}
