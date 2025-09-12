import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding {
  courseName: string = "Angular 20 Practice";
  productPrice: number = 999.99;
  minLengthCharacter: number = 5;
  maxLengthCharacter: number = 10;
  
   showWelcomeMessage(): void {
    alert("Welcome to " + this.courseName);
   }
   changeCourseName(): void { 
    this.courseName = "React tutorials Practice";
  } 
  onCityChange():void {
    alert("City changed");
  }
}

