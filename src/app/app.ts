import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class AppComponent {
  protected readonly title = signal('proyecto_final');
}
