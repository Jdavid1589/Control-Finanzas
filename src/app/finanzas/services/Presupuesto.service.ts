
import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { catchError, map, Observable, Subject, tap, throwError } from 'rxjs';
import { ApiResponse } from '../interface/Ingresos.model';
import { environment } from '../../environments/enviroment.finanzas';

import { IPresupuesto} from '../interface/presupuesto.model';





@Injectable({
  providedIn: 'root',
})
export class PresupuestoService  {



  private readonly _http = inject(HttpClient);
  private readonly _endPoint = environment.api;


  // se declara un Subject privado que se usará para emitir eventos de actualización de productos.
  private _refreshIngresos$ = new Subject<void>();

  // Este método es un getter que devuelve el observable _refreshProducts$.
  get refreshIngresos$() {
    return this._refreshIngresos$.asObservable(); // El uso de asObservable() asegura que no se pueda emitir eventos desde fuera del servicio.
  }



  // -------------------------------
  // 📌 Presupuesto Mensual
  // -------------------------------

  getPresupuestos(): Observable<IPresupuesto[]> {
    return this._http
      .get<ApiResponse<IPresupuesto[]>>(`${this._endPoint}api/presupuestos/list`)
      .pipe(
        map((resp) => resp.object || []),
        catchError((error) => this.handleError(error))
      );
  }

  savePresupuesto(presupuesto: IPresupuesto): Observable<IPresupuesto> {
    return this._http
      .post<ApiResponse<IPresupuesto>>(`${this._endPoint}api/presupuestos/save`, presupuesto)
      .pipe(
        map((resp) => resp.object as IPresupuesto),
        catchError((error) => this.handleError(error))
      );
  }

  // -------------------------------
  // 📌 Manejo de errores
  // -------------------------------

  private handleError(error: any) {
    console.error('Error en servicio:', error);
    return throwError(() => error);
  }



}
