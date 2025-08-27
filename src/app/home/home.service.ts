import { EventEmitter, Injectable, Output } from '@angular/core';

import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

import { Observable, throwError } from 'rxjs';


@Injectable({
  providedIn: 'root'
})

export class HomeService {

  @Output() trigger:EventEmitter<any>=new EventEmitter();
  @Output() disableBtn:EventEmitter<any>=new EventEmitter();



  private httpHeaders = new HttpHeaders({ 'Content-type': 'application/json' })

  constructor(private http: HttpClient, private router: Router) { }


  //metodo  para agregar el token a la cabecera
   private addAuthirizationHeader() {
    let token = sessionStorage.getItem('token')
    if (token != null) {
      return this.httpHeaders.append('Authorization', 'Bearer ' + token);
    } else {
      return this.httpHeaders;
    }
  }

  handleError(err: HttpErrorResponse): Observable<never> {

    sessionStorage.clear()
    //this.router.navigate(['login']);
    this.router.navigate(['home']);
    return throwError(() => err);
  }


}
