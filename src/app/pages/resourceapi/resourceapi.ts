import { Component, inject, resource} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-resourceapi',
  imports: [],
  templateUrl: './resourceapi.html',
  styleUrl: './resourceapi.css'
})
export class Resourceapi {
  http = inject(HttpClient);

  userData = resource({
    loader:() => {
      return fetch("https://jsonplaceholder.typicode.com/users/").then(res => res.json());
    }
  });
  
  userList = rxResource({
    stream: () => this.http.get<any[]>("https://jsonplaceholder.typicode.com/users/"),
  })

  constructor() { 
    setTimeout(() => {
      this.userData.reload();
    }, 5000);
  }

}
