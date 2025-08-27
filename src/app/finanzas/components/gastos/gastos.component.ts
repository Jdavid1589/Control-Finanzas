import { Component, inject, OnInit, signal } from '@angular/core';
import { GastosService } from '../../services/gastos.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule, CurrencyPipe, DecimalPipe } from '@angular/common';
import { ICategoryGastos, IGastos, IGastos_Dto } from '../../interface/gastos.model';
import { FormUtils } from '../../../Util/FormUtils';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'gastos',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './gastos.component.html',
  providers: [DecimalPipe, CurrencyPipe],
  styleUrl: './gastos.component.css',
})
export default class GastosComponent implements OnInit {
  private services$ = inject(GastosService);
  formUtils = FormUtils;

  private fb = inject(FormBuilder);
  private currencyPipe = inject(CurrencyPipe);

  categorias$ = signal<ICategoryGastos[]>([]);
  gastosList$ = signal<IGastos[]>([]);
  gastos$ = signal<IGastos_Dto[]>([]);

  // -------------------------------
  // 📌 ngOnInit
  // -------------------------------

  ngOnInit(): void {
    this.loadCategorias_Gastos();
    this.getGastos();
  }

  // -------------------------------
  // 📌 Formulario de Gastos
  // -------------------------------

  //Formulario para registrar Gastos
  gastoForm: FormGroup = this.fb.group({
    fechaGasto: ['', Validators.required],
    categoriaGastosId: ['', Validators.required],
    montoGasto: [0, Validators.required],
  });

  private loadCategorias_Gastos() {
    this.services$.getCategoriaList().subscribe({
      next: (data) => {
        console.log('Data recibida:', data); // ← Aquí ves la data
        this.categorias$.set(data);
      },
      error: () => {
        console.error('Error cargando categorías'); // ← También puedes loggear errores
        this.categorias$.set([{ nombreCategoria: 'Otros' } as ICategoryGastos]);
      },
    });
  }

  /* productsResource = rxResource({
    request: () => ({}),
    loader: ({}) => {
      return this.services$.getGastos();
    },
  }); */

  getGastos() {
    this.services$.getGastos().subscribe({
      next: (data) => {
        console.log('Gastos Cargados:', data); // <-- inspecciona esto
        this.gastosList$.set(data);
        //  this.dataSource.data = data; // Asigna los datos al dataSource
      },
    });
  }

  private loadCategorias_Presuspuesto() {
    this.services$.getCategoriaList().subscribe({
      next: (data) => {
        console.log('Data recibida:', data); // ← Aquí ves la data
        this.categorias$.set(data);
      },
      error: () => {
        console.error('Error cargando categorías'); // ← También puedes loggear errores
        this.categorias$.set([{ nombreCategoria: 'Otros' } as ICategoryGastos]);
      },
    });
  }

  guardarGasto(): void {
    if (this.gastoForm.invalid) {
      this.gastoForm.markAllAsTouched();
      return;
    }
    console.log('Formulario de gastos válido:', this.gastoForm.value);
    this.services$.saveGasto(this.gastoForm.value).subscribe((nuevo) => {
      this.gastos$.set([...this.gastos$(), nuevo]); // Actualiza la lista de gastos
      this.gastoForm.reset();
    });
  }

  eliminarGasto(id: number): void {
    /*  this.gastoService.deleteGasto(id).subscribe(() => {
      this.gastos = this.gastos.filter((g) => g.id !== id);
    }) */ console.log('Eliminar gasto con ID:', id);
  }
}
