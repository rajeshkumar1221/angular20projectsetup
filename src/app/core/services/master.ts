import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { Constant } from '../constants/Constant';

@Injectable({
  providedIn: 'root'
})
export class Master {
  constructor(private http: HttpClient) { }

  getAllCars() {
    this.http.get(environment.apiUrl + Constant.MODULE_NAME.CAR + Constant.API_METHODS.GET_ALL_CARS); 
  }
}
