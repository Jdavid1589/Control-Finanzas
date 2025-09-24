import { CommonModule, CurrencyPipe, DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ICategoryGastos, IGastos, IGastos_Dto } from '@finanzas/interface/gastos.model';
import { IPresupuesto, IPresupuesto_dto } from '@finanzas/interface/presupuesto.model';
import { DetalleMensual, IReportesfinancieros, ReporteFinanciero, ReporteFinancieroResponse } from '@finanzas/interface/reportes.model';
import { GastosService } from '@finanzas/services/gastos.service';
import { PresupuestoService } from '@finanzas/services/Presupuesto.service';
import { ReportesService } from '@finanzas/services/reportes.service';
import { PaginationService } from '@shared/pagination/pagination.service';
import { Subject, takeUntil, catchError, EMPTY } from 'rxjs';
import { FormUtils } from 'src/app/Util/FormUtils';

@Component({
  selector: 'presupuesto',
  imports: [ReactiveFormsModule, CommonModule, MatIconModule],
  templateUrl: './presupuesto.component.html',
  providers: [DecimalPipe, CurrencyPipe],
  styleUrl: './presupuesto.component.css',
})
export default class PresupuestoComponent {

  // Evitar fugas de memoria
  private destroy$ = new Subject<void>();


  // -------------------------------
  // 📌 Inyeccion de servicios
  // -------------------------------

  private snackBar = inject(MatSnackBar);

  private services$ = inject(PresupuestoService);
  private servicesReportes$ = inject(ReportesService);
  formUtils = FormUtils;

  paginationService = inject(PaginationService);

  private fb = inject(FormBuilder);

   // -------------------------------

   // -------------------------------
  // 📌 Signal
  // -------------------------------
  categorias$ = signal<ICategoryGastos[]>([]);
  presupuestoList$ = signal<IPresupuesto[]>([]);
  presupuesto$ = signal<IPresupuesto_dto[]>([]);
  ReportesCateg$ = signal<IReportesfinancieros[]>([]);

  // -------------------------------




  // -------------------------------
  // 📌 Formulario de Presupuesto
  // -------------------------------

  // Formulario para registrar Presupuesto
  presupForm: FormGroup = this.fb.group({
    id: [null], // <-- Campo oculto para detectar edición
    fecha: ['', Validators.required],
    categoriaGastos: ['', Validators.required],
    descripcion: ['', Validators.required],
    monto: [null, [Validators.required, Validators.min(10)]],
  });

  //---------------------------------


  // -------------------------------
  // 📌 Servicios Reactivos

  presupResource = rxResource({
   // request: () => this.presupuestoList$,
    loader: () => this.services$.getPresupuesto(),
  });


  /* ----------------------Inicio Reportes Generales -------------------------------- */


  // 1️⃣ Consumimos la API con rxResource
   reportTotalesResource = rxResource<ReporteFinancieroResponse, unknown>({
    loader: () => this.servicesReportes$.getReporteFinanciero()
  });

  // 1️⃣.1 Consumimos la API con rxResource
   reportTotalesResource2 = rxResource<ReporteFinanciero, unknown>({
    loader: () => this.servicesReportes$.getReporteFinanciero2()
  });

  // 2️⃣ Computed para no repetir this.reportTotalesResource.value()?....
  detalleMensual = computed<DetalleMensual[]>(() =>
    this.reportTotalesResource.value()?.object.detalleMensual ?? []
  );

  balanceGeneral = computed(() =>
    this.reportTotalesResource.value()?.object.balanceGeneral ?? 0
  );

  totalGeneralIngresos = computed(() =>
    this.reportTotalesResource.value()?.object.totalGeneralIngresos ?? 0
  );

  totalGeneralGastos = computed(() =>
    this.reportTotalesResource.value()?.object.totalGeneralGastos ?? 0
  );

  totalGeneralPresupuesto = computed(() =>
    this.reportTotalesResource.value()?.object.totalGeneralPresupuesto ?? 0
  );

  // 3️⃣ Ejemplo: función para porcentaje de desviación
  calcularPorcentaje2(presupuesto: number | null, gasto: number): number {
    if (!presupuesto || presupuesto === 0) return 0;
    return Math.min(100, Math.round((gasto / presupuesto) * 100));
  }

  /* ----------------------Fin Reportes Generales -------------------------------- */

   // -------------------------------

  listGastosResource = rxResource({
    // request: () => this.categorias$,
    loader: () => this.services$.getCategoriaList(),
  });

  // -------------------------------

  //Reportes por Categoria
  reportesporcategoResource = rxResource({
    loader: () => this.servicesReportes$.getReportesporCategoria(),

  });


  //--------------------------------

  getPresupuesto(): void {
    this.services$.getPresupuesto()
    .pipe(
        takeUntil(this.destroy$),
        catchError((error) => {
          console.error('❌ Error al cargar gastos:', error);
          this.snackBar.open(
            'Error al cargar los gastos. Intenta nuevamente.',
            'Cerrar',
            {
              duration: 4000,
              panelClass: ['snackbar-error'],
            }
          );
          return EMPTY;
        })
      )
      .subscribe((data) => {
        // console.log('✅ Gastos cargados:', data);
        this.presupuestoList$.set(data); // actualiza la señal
      });
  }


  getReportesCategoria(): void {
    this.servicesReportes$.getReportesporCategoria()
    .pipe(
        takeUntil(this.destroy$),
        catchError((error) => {
          console.error('❌ Error al cargar gastos:', error);
          this.snackBar.open(
            'Error al cargar los gastos. Intenta nuevamente.',
            'Cerrar',
            {
              duration: 4000,
              panelClass: ['snackbar-error'],
            }
          );
          return EMPTY;
        })
      )
      .subscribe((data) => {
        console.log('✅ Reportes cargados:', data);
        this.ReportesCateg$.set(data); // actualiza la señal
      });
  }

  //-------------------------------

  addpresupuesto(): void {
    if (this.presupForm.invalid) {
      this.presupForm.markAllAsTouched();
      this.snackBar.open(
        'Por favor completa todos los campos requeridos.',
        'Cerrar',
        {
          duration: 3000,
          panelClass: ['snackbar-error'],
        }
      );
      return;
    }

    const nuevoGasto: IPresupuesto_dto = this.presupForm.value;

    this.services$.savePresupuesto(nuevoGasto)
      .pipe(
        takeUntil(this.destroy$),
        catchError((error) => {
          console.error('Error al guardar Registro:', error);
          this.snackBar.open(
            '❌ Error al guardar el Registro. Intenta nuevamente.',
            'Cerrar',
            {
              duration: 4000,
              panelClass: ['snackbar-error'],
            }
          );
          return EMPTY;
        })
      )
      .subscribe((resp) => {
        console.log('✅ Registro guardado:', resp);

        // 🔄 recargar lista
        this.presupResource.reload();

        // Resetear formulario
        this.presupForm.reset();
        this.presupForm.markAsPristine();
        this.presupForm.markAsUntouched();

        this.snackBar.open('✅ Registro guardado exitosamente.', 'Cerrar', {
          duration: 3000,
          panelClass: ['snackbar-success'],
        });
      });
  }


  //-------------------------------
  // metodo para validar el formulario si esta en modo edicion

  updatePresupuesto(presup: IPresupuesto) {
    if (!presup || !presup.id) return;

    this.presupForm.patchValue({
      id: presup.id,
      fecha: presup.fecha,
      categoriaGastos: presup.categoriaGastos.id, // ← extraer solo el ID
      monto: presup.monto,
      descripcion: presup.descripcion,
    });
    console.log('Presupuesto a editar:', presup);
  }

  //---------------------------------

  //Metoodo para enviar el formulario
  submit() {
    if (this.presupForm.invalid) {
      this.presupForm.markAllAsTouched();
      return;
    }

    const id = this.presupForm.value.id;

    const presupuestoDto: IPresupuesto_dto = {
      fecha: this.presupForm.value.fecha,
      categoriaGastos: this.presupForm.value.categoriaGastos,
      monto: parseFloat((this.presupForm.value.monto + '').replace(/[^0-9.-]+/g, '')) || 0,
      descripcion: this.presupForm.value.descripcion,
    };

    console.log('Presupuesto DTO enviado:', presupuestoDto);

    if (id) {
      // Modo actualización
      this.services$.UpdatePresupuesto(id, presupuestoDto).subscribe({
        next: (updated) => {
          console.log('Presupuesto actualizado:', updated);
          this.presupForm.reset();
          this.presupResource.reload(); // Recarga la lista de Gastos después de actualizar
           this.reportesporcategoResource.reload();
        },
        error: (err) => console.error('Error al actualizar:', err),
      });
    } else {
      // Modo creación
      this.services$.savePresupuesto(presupuestoDto).subscribe({
        next: () => {
          console.log('Presupuesto registrado');
          this.presupForm.reset();
          this.presupResource.reload(); // Recarga la lista de Gastos después de actualizar
           this.reportesporcategoResource.reload();
        },
        error: (err) => console.error('Error al guardar:', err),
      });
    }
  }

  //---------------------------------

  //🗑️ Eliminar Registro presupuesto
  deletePresupuesto(presup: IPresupuesto) {
    const id = presup.id;
    if (!id) {
      console.error('ID de Presupuesto no válido:', id);
      return;
    }
    this.services$.deletePresupuesto(id).subscribe(() => {
     // console.log('Registro eliminado:', id);
      this.presupResource.reload(); // Actualiza la lista de presups después de eliminar
      this.reportesporcategoResource.reload(); // Actualiza la lista de presups después de eliminar

      this.snackBar.open('✅ Registro Eliminado exitosamente.', 'Cerrar', {
          duration: 3000,
          panelClass: ['snackbar-success'],
        });
    });
  }

//------------------------------------------------------

  // ✅  Calculo y formateo de presupuesto


  // Calcular el total de presupuestos
calcularTotal(): number {
  if (!this.presupResource.value()) return 0;
  return this.presupResource.value()?.reduce((total, item) => total + item.monto, 0) ?? 0;
}

// Calcular porcentaje de ejecución
calcularPorcentaje(presupuesto: number, gasto: number): number {
  if (presupuesto <= 0) return 0;
  return Math.min(100, Math.round((gasto / presupuesto) * 100));
}


 // -------------------------------
  // 📌 ngOnInit
  // -------------------------------
  reporte?: ReporteFinancieroResponse;
  detalle: DetalleMensual[] = [];

  ngOnInit(): void {
   this.getReportesCategoria()
  /*  this.servicesReportes$.getReporteFinanciero().subscribe({
      next: (data) => {
        this.reporte = data;
        this.detalle = data.object.detalleMensual;
      },
      error: (err) => console.error('Error cargando reporte:', err)
    }); */
  }



  // ✅ Metodo para evitar fugas de memoria
  // -------------------------------
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    console.log('Suscripcion Cancelada Exitosa ');
  }



}
