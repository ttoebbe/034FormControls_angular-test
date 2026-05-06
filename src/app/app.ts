import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { email } from '@angular/forms/signals';


//normal in eigene Datei-...
export function forbiddenNameValidator(nameRe: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    return control.value == nameRe ? { forbiddenName: { value: control.value } } : null;
  };
}

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  fb = inject(FormBuilder);

  userform = this.fb.group({
    firstname: ['Alex', [forbiddenNameValidator('Paul'), Validators.required, Validators.minLength(4)]],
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
