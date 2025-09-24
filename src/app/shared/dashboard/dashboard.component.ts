import { CommonModule, DatePipe } from '@angular/common';
import { Component, input, signal } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';


interface Comments  {
  text: string,
  date: Date,
  user: string,
  }

@Component({
  selector: 'dashboard',
  imports: [RouterModule, CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  providers: [DatePipe] // necesario si lo vas a inyectar
})
export default class DashboardComponent  {

  collapsed = signal(false);

   //gastos = input.required<IGastos>();

  comments: Comments[] = [
    {
        user: 'User1',
        text: 'This is a comment',
        date: new Date()

    },
    {
        user: 'User2',
        text: 'Este es mi commentario',
        date: new Date()

    },
    {
        user: 'User3',
        text: 'Este es mi Nuevo User',
        date: new Date()

    },
];




}
