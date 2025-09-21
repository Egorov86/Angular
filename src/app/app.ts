import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Magnitogorsk'); // Имя моего города
  protected readonly population = signal(408_000); // Население города
  protected readonly description = signal('A metallurgical city! A Hero City'); // Описание Магнитки
}
