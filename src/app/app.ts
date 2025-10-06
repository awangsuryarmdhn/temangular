import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title= "Tema Angular";
  nama = "Awang Surya R";
  nim = "232102578";
  email = "awang@gmail.com";
  phome = "0812345678"
}
