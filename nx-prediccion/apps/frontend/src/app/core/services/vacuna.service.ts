import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Vacuna {
  id_vacuna: number;
  nro_vacuna: string;
  temperatura_vacuna: string;
  fc_vacuna: string;
  fr_vacuna: string;
  mucosa_vacuna: string;
  aplicacion_vacuna: string;
  fecha_vacuna: Date;       // <-- aquí
  enfermedad_vacuna: string;
  proxima_vacuna: Date;     // <-- aquí
  estado_vacuna: number; 
  id_tipo_vacuna: number[];
  id_paciente: number;
}


@Injectable({ providedIn: 'root' })
export class VacunaService {
  private vacunas: Vacuna[] = [
    {
      id_vacuna: 1,
      nro_vacuna: '1 vacuna',
      temperatura_vacuna: '38.5',
      fc_vacuna: '80',
      fr_vacuna: '25',
      mucosa_vacuna: 'Rosada',
      aplicacion_vacuna: 'Antirrábica',
      fecha_vacuna: new Date('2025-11-15'),
      enfermedad_vacuna: 'Rabia',
      proxima_vacuna: new Date('2025-11-18'),
      estado_vacuna: 1,
      id_tipo_vacuna: [1, 2, 3, 4],
      id_paciente: 1
    },
    {
      id_vacuna: 2,
      nro_vacuna: '1 vacuna',
      temperatura_vacuna: '38.2',
      fc_vacuna: '78',
      fr_vacuna: '24',
      mucosa_vacuna: 'Normal',
      aplicacion_vacuna: 'Parvovirus',
      fecha_vacuna: new Date('2024-06-10'),
      enfermedad_vacuna: 'Parvovirosis',
      proxima_vacuna: new Date('2025-10-20'),
      estado_vacuna: 0,
      id_tipo_vacuna: [3, 4, 8],
      id_paciente: 2
    },
    {
      id_vacuna: 3,
      nro_vacuna: '1 vacuna',
      temperatura_vacuna: '39.0',
      fc_vacuna: '85',
      fr_vacuna: '28',
      mucosa_vacuna: 'Rosada',
      aplicacion_vacuna: 'Triple Felina',
      fecha_vacuna: new Date('2024-02-22'),
      enfermedad_vacuna: 'Calicivirus',
      proxima_vacuna: new Date('2024-02-22'),
      estado_vacuna: 0,
      id_tipo_vacuna: [3, 42],
      id_paciente: 3
    },
  ];

  private actualizarEstados(): void {
    const hoy = new Date();
    this.vacunas = this.vacunas.map(v => {
      const proxima = new Date(v.proxima_vacuna);
      if (v.estado_vacuna === 0 && proxima < hoy) {
        v.estado_vacuna = 3;
      }
      return v;
    });
  }

  getAll(): Observable<Vacuna[]> {
    this.actualizarEstados();
    return of(this.vacunas);
  }

  getById(id: number): Observable<Vacuna | undefined> {
    this.actualizarEstados();
    return of(this.vacunas.find(v => v.id_vacuna === id));
  }

  add(data: Vacuna): void {
    data.id_vacuna = this.vacunas.length + 1;
    this.vacunas.push(data);
  }

  update(data: Vacuna): void {
    const i = this.vacunas.findIndex(v => v.id_vacuna === data.id_vacuna);
    if (i !== -1) this.vacunas[i] = data;
  }

  delete(id: number): void {
    this.vacunas = this.vacunas.filter(v => v.id_vacuna !== id);
  }
}
