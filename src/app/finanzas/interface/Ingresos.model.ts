export type ColumnKeys<T> = Array<keyof T>;


export interface ApiResponse<T> {
  mensaje: string;
  object: T;
}

export interface Reg_Ingresos {
  id: number | null;
  fechaIngreso: string;
  categoriaIngresos: ICategoryIngresos;
  cantidad: number;
  descripcion: string;
}


export interface Reg_Ingresos_Dto {
   fechaIngreso: string;
  categoriaIngresos: number; // Solo el ID del Ingreso
  cantidad: number;
  descripcion: string;
}



export interface ICategoryIngresos {
  id:               number;
  nombreCategoria:    string;
}








