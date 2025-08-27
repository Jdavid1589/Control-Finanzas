
import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { catchError, map, Observable, Subject, tap, throwError } from 'rxjs';
import { ApiResponse, ICategoryIngresos, Reg_Ingresos, Reg_Ingresos_Dto } from '../interface/Ingresos.model';
import { environment } from '../../environments/enviroment.finanzas';





@Injectable({
  providedIn: 'root',
})
export class IngresosService {
  public ingresos = signal<ICategoryIngresos[]>([]);
  private readonly _http = inject(HttpClient);
  private readonly _endPoint = environment.api;
  //private readonly _endCatIngresos = environment.Enp_CatIngresos;

  // se declara un Subject privado que se usará para emitir eventos de actualización de productos.
  private _refreshIngresos$ = new Subject<void>();

  // Este método es un getter que devuelve el observable _refreshProducts$.
  get refreshIngresos$() {
    return this._refreshIngresos$.asObservable(); // El uso de asObservable() asegura que no se pueda emitir eventos desde fuera del servicio.
  }

  // Método para manejar errores
  handleError(error: any) {
    console.error('An error occurred:', error); // Log the error to the console
    throw new Error('Method not implemented.');
  }

  // -------------------------------
  // 📌 Categorías
  // -------------------------------

  // Method to get the list of Categories
  getCategoriaList(): Observable<ICategoryIngresos[]> {
    return this._http
      .get<ApiResponse<ICategoryIngresos[]>>(
        `${this._endPoint}api/CategIngresos/listCateg`,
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

  // -------------------------------
  // 📌 Ingresos
  // -------------------------------

  // Metodo Lista de ingresos
  getIngresos_List(): Observable<Reg_Ingresos[]> {
    //console.log('LIstado de Ingresos Son:', `${this._endPoint}api/ingresos/listIngreso`);
    return this._http
      .get<ApiResponse<Reg_Ingresos[]>>(
        `${this._endPoint}api/ingresos/listIngreso`,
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

  AddIngresos(ingreso: Reg_Ingresos_Dto): Observable<Reg_Ingresos> {
    return this._http
      .post<ApiResponse<Reg_Ingresos>>(
        `${this._endPoint}api/ingresos/addIngreso`,
        ingreso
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

  UpdateIngreso(
    id: number,
    ingreso: Reg_Ingresos_Dto
  ): Observable<Reg_Ingresos> {
    return this._http
      .put<ApiResponse<Reg_Ingresos>>(
        `${this._endPoint}api/ingresos/updIngreso/${id}`,
        ingreso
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

  deleteIngreso(id: number): Observable<void> {
    return this._http
      .delete<void>(`${this._endPoint}api/ingresos/deleteIngreso/${id}`)
      .pipe(
        tap(() => {
          this._refreshIngresos$.next(); // Emit an event to notify subscribers that the list has been updated
        }),
        catchError((error) => {
          this.handleError(error);
          return throwError(() => error);
        })
      );
  }
}
