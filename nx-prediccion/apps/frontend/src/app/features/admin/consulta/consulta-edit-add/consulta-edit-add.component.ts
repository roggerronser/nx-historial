import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { ClienteService, Cliente } from 'apps/frontend/src/app/core/services/cliente.service';
import { ConsultaService, Consulta } from 'apps/frontend/src/app/core/services/consulta.service';
import { PacienteService, Paciente } from 'apps/frontend/src/app/core/services/paciente.service';


@Component({
  selector: 'app-consulta-edit-add',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './consulta-edit-add.component.html',
  styleUrls: ['./consulta-edit-add.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConsultaEditAddComponent implements OnInit {
  private clienteService = inject(ClienteService);
  private pacienteService = inject(PacienteService);
  private consultaService = inject(ConsultaService);
  private fb = inject(FormBuilder);

  form!: FormGroup;
  clientes: Cliente[] = [];
  pacientes: Paciente[] = [];

  ngOnInit(): void {
    this.clienteService.getAll().subscribe(c => this.clientes = c);

    this.form = this.fb.group({
      id_cliente: [null, Validators.required],
      id_paciente: [null, Validators.required],
      fecha_consulta: ['', Validators.required],
      estado_consulta: [0],
      edad: [''],
      temperatura: [''],
      fc: [''],
      fr: [''],
      hidratacion: [''],
      mucosas: [''],
      tiempo_relleno_capilar: [''],
      spo2: [''],
      glucosa: [''],
      presion_arterial: [''],
      otros: [''],
      id_sintoma_signo: [null],
      anamnesis: [''],
      caracteristica: ['']
    });

    // Actualizar pacientes al cambiar cliente
    this.form.get('id_cliente')?.valueChanges.subscribe(clienteId => {
      if (clienteId) {
        this.pacienteService.getAll().subscribe(p => {
          this.pacientes = p.filter(pa => pa.id_cliente === clienteId);
          this.form.get('id_paciente')?.setValue(null);
        });
      }
    });
  }

  guardar(): void {
    if (this.form.valid) {
      const nuevaConsulta: Consulta = this.form.value;
      this.consultaService.add(nuevaConsulta);
      this.form.reset();
      alert('Consulta creada correctamente'); // Puedes reemplazar por tu AlertaComponent
    }
  }

  cancelar(): void {
    this.form.reset();
  }
}
