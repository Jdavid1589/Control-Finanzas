
import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { catchError, map, Observable, Subject, tap, throwError } from 'rxjs';
import { ApiResponse } from '../interface/Ingresos.model';
import { environment } from '../../environments/enviroment.finanzas';

import { ICategoryGastos, IPresupuesto, IPresupuesto_dto} from '../interface/presupuesto.model';





@Injectable({
  providedIn: 'root',
})
export class PresupuestoService {
  public presupuesto = signal<IPresupuesto[]>([]);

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

  // Method to get the list of Categories
  getCategoriaList(): Observable<ICategoryGastos[]> {
    //  console.log('LIstado de categorias Son:',`${this._endPoint}api/Categ/listCateg`);
    return this._http
      .get<ApiResponse<ICategoryGastos[]>>(
        `${this._endPoint}api/Categ/listCateg`,
        {
          // headers: this.addAuthirizationHeader(),
        }
      )
      .pipe(
        map((resp) => {
          return resp.object || [];
        }),
        catchError((error) => {
          this.handleError(error);
          return throwError(() => error);
        })
      );
  }

  // Metodo para Totales Presupuesto
  getTotales(): Observable<ICategoryGastos[]> {
    //  console.log('LIstado de categorias Son:',`${this._endPoint}api/Categ/listCateg`);
    return this._http
      .get<ApiResponse<ICategoryGastos[]>>(
        `${this._endPoint}api/Categ/listCateg`,
        {
          // headers: this.addAuthirizationHeader(),
        }
      )
      .pipe(
        map((resp) => {
          return resp.object || [];
        }),
        catchError((error) => {
          this.handleError(error);
          return throwError(() => error);
        })
      );
  }

  // Metodo Lista de Gastos
  getPresupuesto(): Observable<IPresupuesto[]> {
    // console.log('LIstado de presupuesto Son:',`${this._endPoint}api/presupuestos/listall`);
    return this._http
      .get<ApiResponse<IPresupuesto[]>>(
        `${this._endPoint}api/presupuestos/listall`,
        {
          // headers: this.addAuthirizationHeader(),
        }
      )
      .pipe(
        map((resp) => {
          return resp.object || []; // Ensure an empty array if the response is null
        }),
        catchError((error) => {
          this.handleError(error);
          return throwError(() => error);
        })
      );
  }

  savePresupuesto(presup: IPresupuesto_dto): Observable<IPresupuesto> {
    return this._http
      .post<ApiResponse<IPresupuesto>>(
        `${this._endPoint}api/presupuestos/addPresupuesto`,
        presup
      )
      .pipe(
        map((resp) => resp.object as IPresupuesto),
        catchError((error) => this.handleError(error))
      );
  }

  //-----------------------------------

  // Metodo para Actualizar presupuesto
  UpdatePresupuesto(id: number, presup: IPresupuesto_dto): Observable<IPresupuesto> {
    return this._http
      .put<ApiResponse<IPresupuesto>>(
        `${this._endPoint}api/presupuestos/updPresupuesto/${id}`,
        presup
      )
      .pipe(
        map((resp) => {
          console.log('Response from backend:', resp);
          return resp.object;
        }),
        tap(() => this._refreshIngresos$.next()),
        catchError((error) => {
          this.handleError(error);
          return throwError(() => error);
        })
      );
  }

  //--------------------------------------

  //Metodo para Eliminar Presupuesto
  deletePresupuesto(id: number): Observable<void> {
    return this._http
      .delete<void>(`${this._endPoint}api/presupuestos/delete/${id}`)
      .pipe(
        tap(() => {
          this._refreshIngresos$.next();
        }),
        catchError((error) => {
          this.handleError(error);
          return throwError(() => error);
        })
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
