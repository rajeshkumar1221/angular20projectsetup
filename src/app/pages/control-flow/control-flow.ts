import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-control-flow',
  imports: [FormsModule],
  templateUrl: './control-flow.html',
  styleUrl: './control-flow.css'
})
export class ControlFlow {
  isParagraphVisible:boolean = false;
  showCurrentMonth:string = 'sep';
  cityList:string[] = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'];

  studentList: any[] = [{ name: 'John', age: 20, grade: 'A' },
                        { name: 'Jane', age: 22, grade: 'B' },
                        { name: 'Jim', age: 21, grade: 'C' },
                        { name: 'Jill', age: 23, grade: 'A' }];
  constructor() {}

  showParagraph():void {
    this.isParagraphVisible = true;
  }

  hideParagraph():void {
    this.isParagraphVisible = false;
  }
}
