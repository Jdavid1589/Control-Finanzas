export type ColumnKeys<T> = Array<keyof T>;

export interface IProduct {
  id: number | null;
  nombreProducto: string;
  precioEstimado: number;
  categoria: ICategory;
}
export interface IProduct_Dto {
  nombreProducto: string;
  precioEstimado: number;
  categoria: number; // Solo el ID del Categoria

}

export interface ICategory {
  id:               number;
  nombreCategoria:    string;
}

export interface ApiResponse<T> {
  mensaje: string;
  object: T;
}








