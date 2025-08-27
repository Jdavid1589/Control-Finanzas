import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { routes } from '../../app.routes';

import { animate, style, transition, trigger } from '@angular/animations';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

const MATERIAL_MODULES = [
 MatIconModule, MatButtonModule
];

interface MenuItem {
  title: string;
  path: string;
  icon?: string; // Icono opcional

}

@Component({
  selector: 'sidemenu',
  standalone: true,
  imports: [CommonModule, RouterModule,
    MATERIAL_MODULES
  ],
  templateUrl: './sidemenu.component.html',
  styleUrl: './sidemenu.component.css',
  animations: [ // Animaciones para el menú lateral
    trigger('expandContractMenu', [
      transition(':enter', [
        style({
          opacity: 0,
          height: 0
        }),
        animate('500ms ease-out', style({
          opacity: 1,
          height: '*'
        }))
      ]),
      transition(':leave', [
        style({
          opacity: 1,
          height: '*'
        }),
        animate('500ms ease-out', style({
          opacity: 0,
          height: 0
        }))
      ])
    ])
  ]

})

export default class SidemenuComponent {


    collapsed=signal(false);

    setCollapsed(value: boolean): void {
      this.collapsed.set(value);
    }

    isActive(route: string): boolean {
      return window.location.pathname === route;

    }

    public menuItems = routes
    .filter(route => route.path && !route.path.includes(':'))
    .map(route => ({
      path: route.path,
      title: route.title,

    }));


   // public menuItems = signal<MenuItem[]>([
    /*   { title: 'Dashboard', path: 'Dashboard' }, */
     /*  { title: 'Barra', path: 'toolbar' }, */
      /* { title: 'product', path: '/product' } */
   // ]);


}
