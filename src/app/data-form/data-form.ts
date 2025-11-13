import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; // ✅ Add this

@Component({
  selector: 'app-data-form',
  standalone: true,
  imports: [FormsModule, CommonModule], // ✅ Include CommonModule
  templateUrl: './data-form.html',
  styleUrl: './data-form.css',
})
export class DataFormComponent {
  name: string = '';
  email: string = '';
  age: number | null = null;
  users: any[] = [];

  addUser() {
    if (this.name && this.email && this.age !== null) {
      this.users.push({ name: this.name, email: this.email, age: this.age });
      this.clearForm();
    }
  }

  clearForm() {
    this.name = '';
    this.email = '';
    this.age = null;
  }

  deleteUser(index: number) {
    this.users.splice(index, 1);
  }
}
