import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [RouterLinkActive, RouterOutlet, RouterLink],
  standalone: true,
})
export class App {
  email: string = 'med@gmail.com';
}
