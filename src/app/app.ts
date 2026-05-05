import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports:  [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  firstname = new FormControl('', {
    validators: [Validators.required, Validators.minLength(3)],
  });

  updateInput() {
    this.firstname.setValue('GroßmeisterPflo');
  }

  untouch() {
    this.firstname.markAsUntouched();
  }

}
