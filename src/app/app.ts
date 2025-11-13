import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataFormComponent } from './data-form/data-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, DataFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = 'data-collector';
}
