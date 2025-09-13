import { NgClass, NgStyle } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-att-directive',
  imports: [NgClass,NgStyle],
  templateUrl: './att-directive.html',
  styleUrl: './att-directive.css'
})
export class AttDirective {
  divClassName = signal<string>('');
  div2Green:boolean=false;
  setbgClass(className: string) {
    this.divClassName.set(className);
  }
  toggleBgColor(){
    this.div2Green=!this.div2Green;
  }
}
