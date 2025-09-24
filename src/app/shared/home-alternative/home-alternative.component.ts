import {  Component, inject } from '@angular/core';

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

import { MatIconModule } from '@angular/material/icon';
import { FrontNavbarComponent } from "../front-navbar/front-navbar.component";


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
  selector: 'home-alternative',
  imports: [RouterLink, RouterModule, FrontNavbarComponent],
  templateUrl: './home-alternative.component.html',
})
export  default class HomeAlternativeComponent {

}
