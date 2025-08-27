import { Component, output, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { animate, style, transition, trigger } from '@angular/animations';
import { RouterModule, RouterLink, RouterOutlet } from '@angular/router';

const MATERIAL_MODULES = [
  MatToolbarModule, MatSidenavModule, MatIconModule, MatButtonModule
];

@Component({
  selector: 'toolbar',
  imports: [
    RouterModule,
    RouterOutlet,
     MATERIAL_MODULES
    ],
  template: `
    <header class="flex p-4 text-white bg-gray-800 justify-between border-b-2 border-gray-700">

      <div class="flex items-center space-x-6">
        <img src="assets/imgs/Angular17.ico" alt="" class="w-8 h-8 rounded" />
        <span class=" font-bolt  font-monserrat text-accent" >Control Finanzas</span>


      </div>

      <div class="relative flex items-center">
        <button (click)="collapsed.set(!collapsed())">
          <mat-icon class="text-white">menu</mat-icon>
        </button>
        @if (collapsed()) {
        <div @[expandContractMenu]>
          <div
            class="absolute right-0 top-8 bg-gary-800 p-4 shadow-md bg-gradient-to-br from-blue-600 to-purple-600  rounded-lg"
          >
          <!--  -->
            <a
              class="block py-2 px-4 hover:bg-gray-700 cursor-pointer"
              routerLink="/dashboard"
              routerLinkActive="text-blue-500"
              >Dashboard</a
            >
            <!--  -->
            <a
              class="block py-2 px-4 hover:bg-gray-700 cursor-pointer"
              routerLink="/ingresos"
              routerLinkActive="text-blue-500"
              >Table</a
            >
            <!--  -->

          </div>
        </div>
        }
      </div>
    </header>
    <div class="sm:w-full p-4">
     <router-outlet />
   </div>
  `,
  animations: [
    trigger('expandContractMenu', [
      transition(':enter', [
        style({
          opacity: 0,
          height: 0,
        }),
        animate(
          '500ms ease-out',
          style({
            opacity: 1,
            height: '*',
          })
        ),
      ]),
      transition(':leave', [
        style({
          opacity: 1,
          height: '*',
        }),
        animate(
          '500ms ease-out',
          style({
            opacity: 0,
            height: 0,
          })
        ),
      ]),
    ]),
  ],
})
export default class ToolbarComponent {
  onNewContactEvent = output<void>();

  emitClickOpen(): void {
    this.onNewContactEvent.emit();
  }
  collapsed = signal(false);
}
