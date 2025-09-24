import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, DecimalPipe } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { rxResource } from '@angular/core/rxjs-interop';
import { catchError, EMPTY, Subject, takeUntil } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

import { GastosService } from '../../services/gastos.service';
import { ICategoryGastos, IGastos, IGastos_Dto } from '../../interface/gastos.model';
import { FormUtils } from '../../../Util/FormUtils';
import { MatIconModule } from '@angular/material/icon';
import { PaginationService } from '../../../shared/pagination/pagination.service';
import { PaginationComponent } from "../../../shared/pagination/pagination.component";
import { DetalleMensual, ReporteFinanciero } from '@finanzas/interface/reportes.model';
import { ReportesService } from '@finanzas/services/reportes.service';

@Component({
  selector: 'gastos',
  imports: [ReactiveFormsModule, CommonModule, MatIconModule],
  templateUrl: './gastos.component.html',
  providers: [DecimalPipe, CurrencyPipe],
  styleUrl: './gastos.component.css',
})
export default class GastosComponent {
  private destroy$ = new Subject<void>();
  private snackBar = inject(MatSnackBar);
  private services$ = inject(GastosService);
  private servicesReportes$ = inject(ReportesService);
  formUtils = FormUtils;

  paginationService = inject(PaginationService);

  private fb = inject(FormBuilder);
  private currencyPipe = inject(CurrencyPipe);

  categorias$ = signal<ICategoryGastos[]>([]);
  gastosList$ = signal<IGastos[]>([]);
  gastos$ = signal<IGastos_Dto[]>([]);

  // -------------------------------
  // 📌 ngOnInit
  // -------------------------------

  ngOnInit(): void {
    //  this.loadCategorias_Gastos();
    //this.getGastos();
  }

  // -------------------------------
  // 📌 Formulario de Gastos
  // -------------------------------

  // Formulario para registrar Gastos
  gastoForm: FormGroup = this.fb.group({
    id: [null], // <-- Campo oculto para detectar edición
    fechaGasto: ['', Validators.required],
    categoriaGastos: ['', Validators.required],
    montoGasto: [null, [Validators.required, Validators.min(10)]],
  });

  //---------------------------------

  private loadCategorias_Gastos() {
    this.services$.getCategoriaList().subscribe({
      next: (data) => {
        // console.log('Data recibida:', data); // ← Aquí ves la data
        this.categorias$.set(data);
      },
      error: () => {
        console.error('Error cargando categorías'); // ← También puedes loggear errores
        this.categorias$.set([{ nombreCategoria: 'Otros' } as ICategoryGastos]);
      },
    });
  }

  // -------------------------------
  // 📌 Servicios Reactivos

  gastosResource = rxResource({
    request: () => this.gastosList$,
    loader: () => this.services$.getGastos(),
  });

  listGastosResource = rxResource({
    request: () => this.categorias$,
    loader: () => this.services$.getCategoriaList(),
  });

  // 1️⃣.1 Consumimos la API con rxResource Reporte Financiero
  reportTotalesResource2 = rxResource<ReporteFinanciero, unknown>({
    loader: () => this.servicesReportes$.getReporteFinanciero2(),
  });

  // 2️⃣ Computed para no repetir this.reportTotalesResource.value()?....
  detalleMensual = computed<DetalleMensual[]>(
    () => this.reportTotalesResource2.value()?.detalleMensual ?? []
  );

  balanceGeneral = computed(
    () => this.reportTotalesResource2.value()?.balanceGeneral ?? 0
  );

  totalGeneralGastos = computed(
    () => this.reportTotalesResource2.value()?.totalGeneralGastos ?? 0
  );

  //--------------------------------

  getGastos(): void {
    this.services$
      .getGastos()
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
        this.gastosList$.set(data); // actualiza la señal
      });
  }

  //-------------------------------

  guardarGasto(): void {
    if (this.gastoForm.invalid) {
      this.gastoForm.markAllAsTouched();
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

    const nuevoGasto: IGastos_Dto = this.gastoForm.value;

    this.services$
      .saveGasto(nuevoGasto)
      .pipe(
        takeUntil(this.destroy$),
        catchError((error) => {
          console.error('Error al guardar gasto:', error);
          this.snackBar.open(
            '❌ Error al guardar el gasto. Intenta nuevamente.',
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
        console.log('✅ Gasto guardado:', resp);

        // 🔄 recargar lista
        this.gastosResource.reload();

        // Resetear formulario
        this.gastoForm.reset();
        this.gastoForm.markAsPristine();
        this.gastoForm.markAsUntouched();

        this.snackBar.open('✅ Gasto guardado exitosamente.', 'Cerrar', {
          duration: 3000,
          panelClass: ['snackbar-success'],
        });
      });
  }

  // ✅ Metodo para evitar fugas de memoria
  // -------------------------------
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    console.log('Suscripcion Cancelada Exitosa ');
  }

  //------------------------------

  /* guardarGasto_(): void {
    if (this.gastoForm.invalid) {
      this.gastoForm.markAllAsTouched();
      return;
    }
    console.log('Formulario de gastos válido:', this.gastoForm.value);
    this.services$.saveGasto(this.gastoForm.value).subscribe((nuevo) => {
      this.gastos$.set([...this.gastos$(), nuevo]); // ✅ actualiza la señal de la tabla
      this.gastoForm.reset();
    });
  } */

  //--------------------------------
  editGasto(gasto: IGastos) {
    if (!gasto || !gasto.id) return;

    this.gastoForm.patchValue({
      id: gasto.id,
      fechaGasto: gasto.fechaGasto,
      montoGasto: gasto.montoGasto,
      categoriaGastos: gasto.categoriaGastos.id, // ← extraer solo el ID
    });
    console.log('GAstos a editar:', gasto);
  }

  //--------------------------------

  submit() {
    if (this.gastoForm.invalid) {
      this.gastoForm.markAllAsTouched();
      return;
    }

    const id = this.gastoForm.value.id;

    const gastosDto: IGastos_Dto = {
      fechaGasto: this.gastoForm.value.fechaGasto,
      categoriaGastos: this.gastoForm.value.categoriaGastos,
      montoGasto:
        parseFloat(
          (this.gastoForm.value.montoGasto + '').replace(/[^0-9.-]+/g, '')
        ) || 0,
    };

    console.log('Gasto DTO enviado:', gastosDto);

    if (id) {
      // Modo actualización
      this.services$.UpdateGasto(id, gastosDto).subscribe({
        next: (updated) => {
          console.log('Gasto actualizado:', updated);
          this.gastoForm.reset();
          this.gastosResource.reload(); // Recarga la lista de Gastos después de actualizar
        },
        error: (err) => console.error('Error al actualizar:', err),
      });
    } else {
      // Modo creación
      this.services$.saveGasto(gastosDto).subscribe({
        next: () => {
          console.log('Gasto registrado');
          this.gastoForm.reset();
          this.gastosResource.reload(); // Recarga la lista de Gastos después de actualizar
        },
        error: (err) => console.error('Error al guardar:', err),
      });
    }
  }

  //---------------------------------

  deleteGasto(gasto: IGastos) {
    const id = gasto.id;
    if (!id) {
      console.error('ID de ingreso no válido:', id);
      return;
    }
    this.services$.deleteGastos(id).subscribe(() => {
      console.log('Ingreso eliminado:', id);
      this.gastosResource.reload(); // Actualiza la lista de Gastos después de eliminar
    });
  }

  /* ------------------------------------------------------------- */

  // ✅  Calculo y formateo de presupuesto

  // Calcular el total de presupuestos
  calcularTotalGAstos(): number {
    if (!this.gastosResource.value()) return 0;
    return (
      this.gastosResource.value()?.reduce((total, item) => total + item.montoGasto, 0) ?? 0
    );
  }


}
