import { ICategoryIngresos, Reg_Ingresos } from "./Ingresos.model";

export type ColumnKeys<T> = Array<keyof T>;


export interface ApiResponse<T> {
  mensaje: string;
  object: T;
}

export interface IPresupuesto {
  id?: number;
  categoria: string;
  mes: string; // ejemplo: "2025-08"
  monto: number;
}









