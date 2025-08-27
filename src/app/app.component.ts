import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import SidemenuComponent from './shared/sidemenu/sidemenu.component';
import ToolbarComponent from './shared/toolbar/toolbar.component';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, /* ToolbarComponent, SidemenuComponent */],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',

})
export class AppComponent {
  title = 'Finanzas-19';
}
