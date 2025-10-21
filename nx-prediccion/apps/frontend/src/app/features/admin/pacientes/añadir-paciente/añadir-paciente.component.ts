import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { AlertaComponent } from 'apps/frontend/src/app/shared/components/alerta/alerta.component';
import { PacienteService, Paciente } from 'apps/frontend/src/app/core/services/paciente.service';
import { ClienteService, Cliente } from 'apps/frontend/src/app/core/services/cliente.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-añadir-paciente',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule,
    MatSelectModule,
  ],
  templateUrl: './añadir-paciente.component.html',
  styleUrls: ['./añadir-paciente.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AñadirPacienteComponent implements OnInit {
  pacienteForm!: FormGroup; // <-- aquí el signo !
  clientes: Cliente[] = [];
  

  private clienteService = inject(ClienteService);
  private pacienteService = inject(PacienteService);
  private dialog = inject(MatDialog);
  private dialogRef = inject(MatDialogRef<AñadirPacienteComponent>);
  private fb = inject(FormBuilder);

  ngOnInit(): void {
    this.pacienteForm = this.fb.group({
      paciente: ['', Validators.required],
      especie: ['', Validators.required],
      raza: ['', Validators.required],
      sexo: ['', Validators.required],
      id_cliente: [null, Validators.required], // será seleccionado desde un dropdown
    });

    // Cargar clientes
    this.clienteService.getAll().subscribe(c => this.clientes = c);
  }

  cancelar(): void {
    this.pacienteForm.reset();
    this.dialogRef.close();
  }

  crear(): void {
    if (this.pacienteForm.valid) {
      const alertaRef = this.dialog.open(AlertaComponent, {
        width: '350px',
        data: { mensaje: '¿Está seguro de crear este paciente?' },
      });

      alertaRef.afterClosed().subscribe((confirmado) => {
        if (confirmado === true) {
          const nuevoPaciente: Paciente = this.pacienteForm.value;
          this.pacienteService.add(nuevoPaciente);
          this.pacienteForm.reset();
          this.dialogRef.close('refresh'); // notifica al padre que se refresque la lista
        }
      });
    }
  }
}
