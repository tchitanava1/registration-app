import { Component } from '@angular/core';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
  FormArray,
  AbstractControl,
  ValidatorFn,
} from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class AppComponent {
  registrationForm: FormGroup;

  constructor() {
    this.registrationForm = new FormGroup(
      {
        email: new FormControl('', [Validators.required, Validators.email]),
        username: new FormControl('', [Validators.required, Validators.minLength(3)]),
        birthdate: new FormControl('', [Validators.required, this.minimumAgeValidator(14)]),
        password: new FormControl('', [
          Validators.required,
          Validators.minLength(3),
          this.passwordValidator,
        ]),
        confirmPassword: new FormControl('', [Validators.required]),
        hobbies: new FormArray([new FormControl('')]),
      },
      { validators: this.passwordsMatchValidator },
    );
  }

  passwordsMatchValidator: ValidatorFn = (group: AbstractControl) => {
    const password = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return password === confirm ? null : { passwordMismatch: true };
  };

  passwordValidator(control: AbstractControl) {
    const value: string = control.value || '';
    const hasCapital = /[A-Z]/.test(value);
    const hasSpecial = /[!#$%&]/.test(value);
    return hasCapital && hasSpecial ? null : { passwordInvalid: true };
  }

  minimumAgeValidator(minAge: number): ValidatorFn {
    return (control: AbstractControl) => {
      const value: string = control.value;
      if (!value) return null;
      const birth = new Date(value);
      const today = new Date();
      let age = today.getFullYear() - birth.getFullYear();
      const monthDiff = today.getMonth() - birth.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) age--;
      return age >= minAge ? null : { tooYoung: true };
    };
  }

  get hobbies(): FormArray {
    return this.registrationForm.get('hobbies') as FormArray;
  }

  addHobby(): void {
    this.hobbies.push(new FormControl(''));
  }

  removeHobby(index: number): void {
    if (this.hobbies.length > 1) this.hobbies.removeAt(index);
  }

  onSubmit(): void {
    if (this.registrationForm.valid) {
      alert(JSON.stringify(this.registrationForm.value, null, 2));
      console.log(this.registrationForm.value);
    } else {
      this.registrationForm.markAllAsTouched();
      alert('Form has errors. Please fix them.');
    }
  }
}
