

export type ColumnKeys<T> = Array<keyof T>;


export interface ApiResponse<T> {
  mensaje: string;
  object: T;
}



export interface IReportesfinancieros {
  periodo: string;
  categoria: string;
  presupuesto: number;
  gasto: number | null;
  saldo: number;
}


/* ------------------------------- */

// models/reporte-financiero.model.ts

export interface ReporteFinancieroResponse {
  mensaje: string;
  object: ReporteFinanciero;
}

export interface ReporteFinanciero {
  totalGeneralIngresos: number;
  totalGeneralPresupuesto: number;
  totalGeneralGastos: number;
  balanceGeneral: number;
  detalleMensual: DetalleMensual[];
}

export interface DetalleMensual {
  periodo: string;
  categorias: Categoria[];
  totalIngresos: number;
  totalPresupuesto: number;
  totalGastos: number;
  balance: number;
  desviacionPresupuesto: number;
}

export interface Categoria {
  tipo: 'INGRESO' | 'GASTO';  // restringimos valores posibles
  categoria: string;
  monto: number;
  presupuestado: number | null;
  diferencia: number | null;
}



/* --------------------- */



