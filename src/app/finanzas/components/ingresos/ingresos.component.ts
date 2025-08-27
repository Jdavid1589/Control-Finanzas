import {  CommonModule, CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, OnInit, signal, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';

import {  MatIconModule } from '@angular/material/icon';
import { IngresosService } from '../../services/ingresos.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { ICategoryIngresos, Reg_Ingresos, Reg_Ingresos_Dto } from '../../interface/Ingresos.model';
import { FormUtils } from '../../../Util/FormUtils';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { GridComponent } from '../../../shared/grid/grid.component';



const MATERIAL_MODULES = [
 MatIconModule, MatButtonModule, MatIconModule
];


@Component({
  selector: 'ingresos',
  imports: [
/*     GridComponent, */
    CommonModule,
    ReactiveFormsModule,
    MatTableModule,
    MatPaginatorModule,
    MATERIAL_MODULES,
  ],
  templateUrl: './ingresos.component.html',
  providers: [DecimalPipe, CurrencyPipe],
  styleUrl: './ingresos.component.css',
})
export default class IngresosComponent implements OnInit {

  // Definimos las columnas que queremos mostrar en la tabla
   displayedColumns: string[] = ['fecha','categoria','cantidad', 'descripcion' ];
   dataSource = new MatTableDataSource<Reg_Ingresos>();
   //data = input<Reg_Ingresos[]>();

  //   displayedColumns: string[] = (['fecha','categoria','cantidad', 'descripcion'] as (keyof Reg_Ingresos)[])
    // .map(key => key as string);
    //  dataSource: MatTableDataSource<Reg_Ingresos>;



  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ingresos$ = signal<Reg_Ingresos[]>([]);
  private fb = inject(FormBuilder);
  private currencyPipe = inject(CurrencyPipe);

  categorias = signal<ICategoryIngresos[]>([]);
  private ingresoService = inject(IngresosService);
  formUtils = FormUtils;


  pageSize = signal(5);
  currentPage = signal(0);

  // Computed property para los ingresos paginados
  pagedIngresos = computed(() => {
    const startIndex = this.currentPage() * this.pageSize();
    return this.ingresos$().slice(startIndex, startIndex + this.pageSize());
  });




  // Método para manejar el cambio de página
  onPageChange(event: PageEvent) {
    this.currentPage.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }


//Formulario para registrar ingresos
  form: FormGroup = this.fb.group({
    id: [null], // <-- Campo oculto para detectar edición
    fecha: ['', Validators.required],
    cantidad: [null, [Validators.required, Validators.min(10)]],
    categoria: ['', Validators.required],
    descripcion: [''], // opcional
  });



  ngOnInit(): void {
    this.loadCategorias();
    this.getIngresos();
  }

/*   ingresosResource = rxResource({
    request: () => ({ query: this.ingresos$() }),
    loader: ({ request }) => {
      if (!request.query) return of([]);
      return this.ingresoService.getIngresos_List();
    },
  }); */

  getIngresos() {
    this.ingresoService.getIngresos_List().subscribe({
      next: (data) => {
      // console.log('Ingresos cargados:', data);  // <-- inspecciona esto
        this.ingresos$.set(data);
        this.dataSource.data = data; // Asigna los datos al dataSource
      },
    });
  }

  private loadCategorias() {
    this.ingresoService.getCategoriaList().subscribe({
      next: (data) => this.categorias.set(data),
      error: () =>
        this.categorias.set([
          { nombreCategoria: 'Otros' } as ICategoryIngresos,
        ]),
    });
  }

// Método para iniciar la edición (llamado al hacer click en editar)
editIngreso(ingreso: Reg_Ingresos) {
  if (!ingreso || !ingreso.id) return;

  this.form.patchValue({
    id: ingreso.id, // <--- ESTO es clave para que el submit detecte "update"
    fecha: ingreso.fechaIngreso,
    categoria: ingreso.categoriaIngresos.id,
    cantidad: ingreso.cantidad,
    descripcion: ingreso.descripcion
  });
//  console.log('Ingreso a editar:', ingreso);
}


submit() {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  const id = this.form.value.id; // Detectar si es edición
  const ingresoDto: Reg_Ingresos_Dto = {
    fechaIngreso: this.form.value.fecha,
    categoriaIngresos: this.form.value.categoria,
    cantidad: parseFloat(
    (this.form.value.cantidad + '').replace(/[^0-9.-]+/g, '')
  ) || 0,
    descripcion: this.form.value.descripcion,
  };

  if (id) {
    // Modo actualización
    this.ingresoService.UpdateIngreso(id, ingresoDto).subscribe({
      next: (updated) => {
     //   console.log('Ingreso actualizado:', updated);
        this.getIngresos();
        this.form.reset();
      },
      error: (err) => console.error('Error al actualizar:', err),
    });
  } else {
    // Modo creación
    this.ingresoService.AddIngresos(ingresoDto).subscribe({
      next: () => {
     //   console.log('Ingreso registrado:', ingresoDto);
        this.getIngresos();
        this.form.reset();
      },
      error: (err) => console.error('Error al guardar:', err),
    });
  }
  }


  deleteIngreso(ingresos: Reg_Ingresos){
    const id = ingresos.id;
    if (!id) {
      console.error('ID de ingreso no válido:', id);
      return;
    }
    this.ingresoService.deleteIngreso(id).subscribe(() => {
      console.log('Ingreso eliminado:', id);
      this.getIngresos(); // Actualiza la lista de ingresos después de eliminar
    });
  }

  /* ----------------------- Util------------------------ */

  currencyOptions = {
    prefix: '$ ',
    thousands: ',',
    decimal: '.',
    allowNegative: false,
    align: 'right',
    precision: 0,
  };

  formatMoneda(num: number) {
    const money = num;
    const currency = function (number: number) {
      return new Intl.NumberFormat('en-US', {
        style: 'decimal',
        currency: 'COP',
        minimumFractionDigits: 0,
      }).format(number);
    };
    return currency(num);
  }

  getFormControl(input: string) {
    switch (input) {
      case 'CMO':
        return this.form.get('cantidad');
      default:
        return null;
    }
  }

  formatInputToMoney(input: string) {
    const formControl = this.getFormControl(input);
    if (formControl) {
      const value = formControl.value.replace(/[$,]/g, '');
      if (value.match(/^[0-9]*$/)) {
        const formattedValue = this.formatMoneda(Number(value));
        formControl.setValue(formattedValue);
      } else {
        formControl.setValue('');
      }
    }
  }


//Metdodo para formatear el campo de cantidad en tiempo real
formatCurrency(event: Event) {
  const input = event.target as HTMLInputElement;

  // Obtener valor numérico sin símbolos
  let numericValue = input.value.replace(/[^0-9.-]+/g, '');

  // Convertir a número y formatear
  if (numericValue) {
    const formatted = this.currencyPipe.transform(numericValue, 'USD', 'symbol', '1.0-0');
    // 👆 '1.0-0' redondea a entero sin decimales
    this.form.get('cantidad')?.setValue(formatted, { emitEvent: false });
  } else {
    this.form.get('cantidad')?.setValue('', { emitEvent: false });
  }
  }

}


