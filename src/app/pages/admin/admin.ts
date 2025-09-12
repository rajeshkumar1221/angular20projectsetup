import { Component } from '@angular/core';

@Component({
  selector: 'app-admin',
  imports: [],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
  standalone: true
})
export class Admin {
firstName: string = "Rajesh";
lastName: string = "Karnatakam"; 
getFullName(): string {
  return this.firstName + " " + this.lastName;  
} 
}  
