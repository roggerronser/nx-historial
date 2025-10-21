import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy, Input, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule } from '@angular/material/dialog';
import { Examen, ExamenService } from 'apps/frontend/src/app/core/services/examen.service';
import { Consulta, ConsultaService } from 'apps/frontend/src/app/core/services/consulta.service';

@Component({
  selector: 'app-examen',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatCardModule, MatDialogModule],
  templateUrl: './examen.component.html',
  styleUrls: ['./examen.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExamenComponent implements OnInit {
  @Input() idConsulta!: number;

  examenes = signal<Examen[]>([]);
  pdfActual = signal<string | null>(null);

  constructor(
    private examenService: ExamenService,
    private consultaService: ConsultaService
  ) {}

  ngOnInit(): void {
    this.examenService.getAll().subscribe(exs => {
      this.examenes.set(exs.filter(e => e.id_consulta === this.idConsulta));
    });
  }

  verPdf(pdf: string) {
    this.pdfActual.set(pdf);
  }

  cerrarPdf() {
    this.pdfActual.set(null);
  }

  descargarPdf(pdf: string) {
    const link = document.createElement('a');
    link.href = `/assets/pdf/${pdf}`; // Ruta simulada de PDFs
    link.download = pdf;
    link.click();
  }

  agregar() {
    console.log('Agregar resultado final para consulta ID:', this.idConsulta);
  }

  eliminar(id: number) {
    this.examenService.delete(id);
    this.examenes.set(this.examenes().filter(e => e.id_examen !== id));
  }
}
