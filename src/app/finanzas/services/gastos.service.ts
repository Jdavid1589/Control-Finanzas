
import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { catchError, map, Observable, of, Subject, tap, throwError } from 'rxjs';
import { ApiResponse } from '../interface/Ingresos.model';
import { environment } from '../../environments/enviroment.finanzas';
import {  ICategoryGastos, IGastos, IGastos_Dto } from '../interface/gastos.model';
import { IPresupuesto, IPresupuesto_dto } from '@finanzas/interface/presupuesto.model';

interface Options {
  limit?: number;
  offset?: number;
  gender?: string;
}

@Injectable({
  providedIn: 'root',
})
export class GastosService {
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
  // 📌 Categorías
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

  getCategoriaList_presupuesto(): Observable<ICategoryGastos[]> {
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

  // -------------------------------
  // 📌 Gastos
  // -------------------------------
  
// Metodo Lista de Gastos
  getGastos(): Observable<IGastos[]> {
    return this._http.get<ApiResponse<IGastos[]>>(`${this._endPoint}api/gastos/listGastos`,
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


  saveGasto(gasto: IGastos_Dto): Observable<IGastos> {
    return this._http.post<ApiResponse<IGastos>>(`${this._endPoint}api/gastos/addGastos`, gasto
      )
      .pipe(
        map((resp) => resp.object as IGastos),
        catchError((error) => this.handleError(error))
      );
  }

  //-----------------------------------
  UpdateGasto(id: number, gasto: IGastos_Dto): Observable<IGastos> {
    return this._http.put<ApiResponse<IGastos>>(`${this._endPoint}api/gastos/updGastos/${id}`, gasto)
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

  //-----------------------------------

  deleteGastos(id: number): Observable<void> {
    return this._http
      .delete<void>(`${this._endPoint}api/gastos/deleteGastos/${id}`)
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
