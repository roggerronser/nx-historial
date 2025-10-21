import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Examen {
  id_examen: number;
  tipo_examen: string;
  pdf_examen: string;
  diagnt_presuntivo: string;
  id_consulta: number;
}

@Injectable({ providedIn: 'root' })
export class ExamenService {
  private examenes: Examen[] = [
    { id_examen: 1, tipo_examen: 'laboratorio', pdf_examen: 'hemograma_boby.pdf', diagnt_presuntivo: 'Anemia leve', id_consulta: 1 },
    { id_examen: 2, tipo_examen: 'auxiliar', pdf_examen: 'rx_luna.pdf', diagnt_presuntivo: 'Bronquitis', id_consulta: 2 },
  ];

  getAll(): Observable<Examen[]> { return of(this.examenes); }
  getById(id: number): Observable<Examen | undefined> { return of(this.examenes.find(e => e.id_examen === id)); }
  add(data: Examen): void { data.id_examen = this.examenes.length + 1; this.examenes.push(data); }
  update(data: Examen): void {
    const i = this.examenes.findIndex(e => e.id_examen === data.id_examen);
    if (i !== -1) this.examenes[i] = data;
  }
  delete(id: number): void { this.examenes = this.examenes.filter(e => e.id_examen !== id); }
}

