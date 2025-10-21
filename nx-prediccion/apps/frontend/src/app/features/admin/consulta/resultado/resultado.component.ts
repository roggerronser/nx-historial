import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy, Input, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { Resultado, ResultadoService } from 'apps/frontend/src/app/core/services/resultado.service';
import { ExamenService } from 'apps/frontend/src/app/core/services/examen.service';

@Component({
  selector: 'app-resultado',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatCardModule],
  templateUrl: './resultado.component.html',
  styleUrls: ['./resultado.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ResultadoComponent implements OnInit {
  @Input() idConsulta!: number;

  resultados = signal<Resultado[]>([]);

  constructor(
    private resultadoService: ResultadoService,
    private examenService: ExamenService
  ) {}

  ngOnInit(): void {
    // 🧠 1. Obtener los exámenes relacionados con esta consulta
    this.examenService.getAll().subscribe(examenes => {
      const idsExamenes = examenes
        .filter(e => e.id_consulta === this.idConsulta)
        .map(e => e.id_examen);

      // 🧠 2. Obtener los resultados relacionados con esos exámenes
      this.resultadoService.getAll().subscribe(resultados => {
        this.resultados.set(resultados.filter(r => idsExamenes.includes(r.id_examen)));
      });
    });
  }

  agregar() {
    console.log('Agregar nuevo resultado para consulta ID:', this.idConsulta);
  }

  eliminar(id: number) {
    this.resultadoService.delete(id);
    this.resultados.set(this.resultados().filter(r => r.id_resultado !== id));
  }
}
