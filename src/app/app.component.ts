import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import SidemenuComponent from './shared/sidemenu/sidemenu.component';
import ToolbarComponent from './shared/toolbar/toolbar.component';
import { FrontNavbarComponent } from "./shared/front-navbar/front-navbar.component";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',

})
export class AppComponent {
  title = 'Finanzas-19';
}
