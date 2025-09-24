import { ICategoryIngresos, Reg_Ingresos } from "./Ingresos.model";

export type ColumnKeys<T> = Array<keyof T>;


export interface ApiResponse<T> {
  mensaje: string;
  object: T;
}

export interface IPresupuesto {
  id: number | null;
  fecha: string;
  categoriaGastos: ICategoryGastos ;
  monto: number;
  descripcion: string;
}

export interface IPresupuesto_dto {
  fecha: string;
  categoriaGastos: number ;
  monto: number;
  descripcion: string;
}


export interface CategoriaGastos {
  nombreCategoria: string;
}


export interface ICategoryGastos{
  id:               number;
  nombreCategoria:    string;
}









