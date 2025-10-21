import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-detalle-paciente',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './detalle-paciente.component.html',
  styleUrl: './detalle-paciente.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DetallePacienteComponent {
  @Input() paciente: any;
 }
