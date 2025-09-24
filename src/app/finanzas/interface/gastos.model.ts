import { ICategoryIngresos, Reg_Ingresos } from "./Ingresos.model";
import { IPresupuesto } from "./presupuesto.model";

export type ColumnKeys<T> = Array<keyof T>;


export interface ApiResponse<T> {
  mensaje: string;
  object: T;
}


// Para lo que recibes del backend (listar)
export interface IGastos {
  id: number | null ;
  fechaGasto: string;
  montoGasto: number;
  categoriaGastos: ICategoryGastos;


}

// Para lo que envías al backend (crear / actualizar)
export interface IGastos_Dto {
  fechaGasto: string;
  montoGasto: number;
  categoriaGastos: number; // Solo el ID del Ingreso
}

export interface ICategoryGastos{
  id:               number;
  nombreCategoria:    string;
}










