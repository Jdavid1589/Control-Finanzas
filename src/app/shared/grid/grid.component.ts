import { CommonModule, CurrencyPipe, DecimalPipe,  } from '@angular/common';
import {
  Component,
  effect,
  inject,
  input,
  linkedSignal,
  signal,
  viewChild,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';


/* import de Materil */
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';




const MATERIAL_MODULES = [
  MatTableModule,
  MatSortModule,
  MatPaginatorModule,
  MatButtonModule,
  MatIconModule,
  MatToolbarModule,
  MatFormFieldModule,
  MatToolbarModule,
  MatIconModule,
  MatInputModule,
  MatFormFieldModule,
  MatDialogModule,
];

@Component({
    selector: 'app-grid',
    imports: [
        ReactiveFormsModule,
        CommonModule,
        RouterModule,
        FormsModule,
        MATERIAL_MODULES,
    ],
    providers: [CurrencyPipe, DecimalPipe], // Proveer CurrencyPipe aquí
    templateUrl: './grid.component.html',
    styleUrl: './grid.component.css'
})
export class GridComponent<T> {

  searchValue: FormControl;


  private currencyPipe_= inject(CurrencyPipe);



  data = input.required<T[]>();
  sortableColumns = input<string[]>([]);
  displayedColumns = input.required<string[]>();
  dataSource = new MatTableDataSource<T>();

  valueToFilter = signal('');

  private readonly _paginator = viewChild.required<MatPaginator>(MatPaginator);
  private readonly _sort = viewChild.required<MatSort>(MatSort);


  // Initialize selectedOption to the first shipping option.
  selectedOption = linkedSignal(() => this.valueToFilter());



  constructor()
     {
      // Efecto para filtrar los datos (Busqueda)
    effect(
      () => {
        if (this.valueToFilter()) {
          this.dataSource.filter = this.valueToFilter();
        } else {
          this.dataSource.filter = '';
        }
        if (this.data()) {
          this.dataSource.data = this.data()!;
        }
      },

    );
    this.searchValue = new FormControl('');
  }

  ngOnInit(): void {
    this.dataSource.data = this.data(); // Asigna los datos al dataSource
    this.dataSource.sort = this._sort();
  /*   this.dataSource.paginator = this._paginator(); */
  }




  formatCurrency(value: string): string {
    // Remove all non-numeric characters except the decimal point
    const numberValue = parseFloat(value.replace(/[^\d.-]/g, ''));
    return this.currencyPipe_.transform(numberValue, 'USD', 'symbol', '1.2-2') || '';
  }





}
