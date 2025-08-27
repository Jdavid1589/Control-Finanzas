import { Component, inject } from '@angular/core';
import { RouterLink, RouterModule, } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';

import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';

import { MatSidenavModule } from '@angular/material/sidenav';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { HomeService } from './home.service';
import { MatIconModule } from '@angular/material/icon';
import DashboardComponent from "../shared/dashboard/dashboard.component";
import IngresosComponent from "../finanzas/components/ingresos/ingresos.component";
import GastosComponent from "../finanzas/components/gastos/gastos.component";






const MATERIAL_MODULES=[
  MatToolbarModule,
  MatSidenavModule,
  MatButtonModule,
  MatIconModule,
  MatDividerModule,
  MatMenuModule,
  MatInputModule,

  MatCardModule,
  MatDialogModule,

  MatTableModule

]

interface MenuItem {
  title: string;
  route: string;
}

@Component({
  selector: 'home',
  imports: [
    RouterLink,
    RouterModule,
    MATERIAL_MODULES,
    DashboardComponent,
    IngresosComponent,
    GastosComponent
],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})


export  default class HomeComponent {

  //public menuItems = signal<MenuItem[]>([{ title: 'home', route: '/home' }]);

  // En tu componente
isDarkTheme = false;

toggleTheme() {
  this.isDarkTheme = !this.isDarkTheme;
  document.documentElement.setAttribute('data-theme', this.isDarkTheme ? 'dark' : 'light');
}

  constructor(
   // private service: HomeService,
  ) {}

  private service = inject (HomeService);

  ngOnInit(): void {
    this.service.trigger.subscribe((resp) => {
      this.selPage = 0;
    });
  }

  btnsEnable: boolean = true;
  selPage = 0;
  openView(view: number) {
    if (this.btnsEnable) {
      this.selPage = view;
    }
  }



   //*********** */

/*   private readonly _modalSvc = inject(DialogService);

  onClickNewContact(): void {
    this._modalSvc.openModal<DialogComponent>(DialogComponent);
  } */

  /*  closeSession() {
    this.service.createBack().subscribe({
      next: (resp) => {
        if (resp) {
          Swal.fire({
            position: 'center',
            icon: 'success',
            title: 'Copia de respaldo generada',
            showConfirmButton: false,
            timer: 1500,
          })
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Fallo copia de respaldo',
            text: '',
          });
        }
      },
      error: () => {
        Swal.fire({
          icon: 'error',
          title: 'Fallo copia de respaldo',
          text: 'Intente nuevamente más tarde.',
        });
      }
    });
    sessionStorage.clear();
    this.router.navigate(['login']);
  } */
}
