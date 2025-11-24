import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-counter',
  imports: [FormsModule],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
    count = 0;

  increase() {
    this.count++;
  }

  decrease() {
    
      this.count--;
    
  }

}
