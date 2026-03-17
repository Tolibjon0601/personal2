import { CommonModule } from '@angular/common';
import { Component, model, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  // protected readonly title = signal('Personal');
  // form: FormGroup;
  // users: { name: string; surname: string; date: number }[] = [];
  // constructor(private fb: FormBuilder) {
  //   this.form = this.fb.group({
  //     name: [''],
  //     surname: [''],
  //     date: [],
  //   });
  //   this.loadData();
  // }
  // addUser() {
  //   const value = this.form.value;
  //   if (value.name && value.surname && value.date) {
  //     this.users.push({
  //       name: value.name,
  //       surname: value.surname,
  //       date: value.date,
  //     });
  //     this.saveUsers();
  //     this.form.reset();
  //   }
  // }
  // saveUsers() {
  //   localStorage.setItem('users', JSON.stringify(this.users));
  // }
  // loadData() {
  //   const data = localStorage.getItem('users');
  //   if (data) {
  //     this.users = JSON.parse(data);
  //   }
  // }
  form: FormGroup;
  cars: { name: string; model: string; price: number }[] = [];
  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      model: [''],
      name: [''],
      price: [],
    });
  }
  addCar() {
    const value = this.form.value;
    if (value.name && value.model && value.price) {
      this.cars.push({
        name: value.name,
        model: value.model,
        price: value.price,
      });
      this.saveCars();
      this.form.reset();
    }
  }
  saveCars() {
    localStorage.setItem('cars', JSON.stringify(this.cars));
  }
}
