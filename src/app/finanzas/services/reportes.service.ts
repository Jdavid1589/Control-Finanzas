
import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { catchError, map, Observable, of, Subject, tap, throwError } from 'rxjs';
import { ApiResponse } from '../interface/Ingresos.model';
import { environment } from '../../environments/enviroment.finanzas';
import {  ICategoryGastos, IGastos, IGastos_Dto } from '../interface/gastos.model';
import { IPresupuesto } from '@finanzas/interface/presupuesto.model';
import { IReportesfinancieros, ReporteFinanciero, ReporteFinancieroResponse } from '@finanzas/interface/reportes.model';



@Injectable({
  providedIn: 'root',
})
export class ReportesService {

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
  // 📌 Reporte Presupuesto
  // -------------------------------

  // Metodo para listar Reportes Presupuesto por categoria
 getReportesporCategoria(): Observable<IReportesfinancieros[]> {
  return this._http.get<IReportesfinancieros[]>(
    `${this._endPoint}api/presupuestos/por-categoria`
  ).pipe(
    catchError((error) => {
      this.handleError(error);
      return throwError(() => error);
    })
  );
}

  //-----------------------------------

  // Metodo para listar Reportes Presupuesto por Mes Totales finales
  getReportesporMes(): Observable<IReportesfinancieros[]> {
    //  console.log('LIstado de categorias Son:',`${this._endPoint}api/Categ/listCateg`);
    return this._http.get<ApiResponse<IReportesfinancieros[]>>(`${this._endPoint}api/presupuestos/por-mes`,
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

  //-----------------------------------

  // Metodo para listar Reportes Presupuesto por Mes y Categoria totales finales
  getReportesporMesyCateg(): Observable<IReportesfinancieros[]> {
    //  console.log('LIstado de categorias Son:',`${this._endPoint}api/Categ/listCateg`);
    return this._http.get<ApiResponse<IReportesfinancieros[]>>(`${this._endPoint}api/presupuestos/por-mes-categ`,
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

  //-----------------------------------


  getReporteFinanciero(): Observable<ReporteFinancieroResponse> {
    return this._http.get<ReporteFinancieroResponse>(`${this._endPoint}api/reportes/completo`);
  }

  getReporteFinanciero2(): Observable<ReporteFinanciero> {
  return this._http.get<ReporteFinanciero>(`${this._endPoint}api/reportes/completo2`);
}












  // -------------------------------
  // 📌 Manejo de errores
  // -------------------------------

  private handleError(error: any) {
    console.error('Error en servicio:', error);
    return throwError(() => error);
  }





}
