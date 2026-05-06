import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  fb = inject(FormBuilder);

  userform = this.fb.group({
    firstname: ['Alex', [Validators.required, Validators.minLength(4)]],
    email: ['', [Validators.required, Validators.email]],
  });

get email() {  
  return this.userform.get('email');
}



  // userform = new FormGroup({
  //   firstname: new FormControl('', {
  //     validators: [Validators.required, Validators.minLength(4)],
  //   }),
  //   email: new FormControl('', {
  //     validators: [Validators.required, Validators.email],
  //   }),
  // });

  fillform() {
    this.userform.setValue({
      firstname: 'GroßmeisterPflo',
      email: 'großmeisterpflo@example.com',
    });
  }
  patchform() {
    this.userform.patchValue({
      firstname: 'Banana',
    });
  }

  formSubmit() {
    console.log(this.userform.value);
  }

  formReset() {
    this.userform.reset();
  }
}

// updateInput() {
//   this.firstname.setValue('GroßmeisterPflo');
// }

// untouch() {
//   this.firstname.markAsUntouched();
// }
