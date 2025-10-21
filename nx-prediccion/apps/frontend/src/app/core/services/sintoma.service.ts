import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Sintoma {
  id_sintoma: number;
  sintoma: string;
}

@Injectable({
  providedIn: 'root'
})
export class SintomaService {
  private sintomaData: Sintoma[] = [
    { id_sintoma: 1, sintoma: 'Fiebre' },
    { id_sintoma: 2, sintoma: 'Tos' },
    { id_sintoma: 3, sintoma: 'Dolor de cabeza' },
    
  ];

  constructor() {}

  // Obtener todos los Sintomas
  getSintomas(): Observable<Sintoma[]> {
    return of(this.sintomaData);
  }

  // Obtener un Sintoma por id
  getSintomaById(id: number): Observable<Sintoma | undefined> {
    const sintoma = this.sintomaData.find(s => s.id_sintoma === id);
    return of(sintoma);
  }
}
