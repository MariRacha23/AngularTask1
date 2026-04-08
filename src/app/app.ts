import { Component,  } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  images: string[] = [
    'images/racha1.jpg',
    'images/racha2.jpg',
    'images/racha3.jpg',
    'images/racha4.jpg',
    'images/racha5.jpg',
    'images/racha6.jpg',
    'images/racha7.jpg',
    'images/racha8.jpg',
    'images/racha9.jpg',
    'images/racha10.jpg',
    'images/racha11.jpg',
    'images/racha12.jpg',
    'images/racha13.jpg',
    'images/racha14.jpg',
    'images/racha15.jpg',
  ];

  currentIndex: number = 0;

  next() {
    if (this.currentIndex === this.images.length - 1) {
      this.currentIndex = 0;
    } else {    
        this.currentIndex++;
    }
  }

  prev () {
    if (this.currentIndex === 0) {
      this.currentIndex = this.images.length - 1;
    } else {    
        this.currentIndex--;
    }
  }
}
