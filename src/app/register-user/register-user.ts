import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserRequest, UserService } from './register-user-service/user-service';
import { CommonModule } from '@angular/common';
import { MATERIAL_IMPORTS } from '../material.imports';

@Component({
  selector: 'app-register-user',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ...MATERIAL_IMPORTS],
  templateUrl: './register-user.html',
  styleUrl: './register-user.css'
})
export class RegisterUser {
  userForm: FormGroup;
  successMessage = '';
  errorMessage = '';

  constructor(private fb: FormBuilder, private userService: UserService) {
    this.userForm = this.fb.group({
      username: ['', 
        [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(50),
        Validators.pattern(/^[a-zA-Z0-9._@-]+$/)
      ]],

      password: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(50),
        Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&^#_\-+=(){}\[\]:;"'<>,./~`|\\]).{8,50}$/)
      ]],

      type: ['', Validators.required],
      stateCode: ['', Validators.required],
      districtCode: ['', Validators.required],
      subDistrictCode: ['', Validators.required],
      localbodyCode: ['', Validators.required],
      localbodyType: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.userForm.valid) {
      const user: UserRequest = this.userForm.value;
      this.userService.createUser(user).subscribe({
        next: (res) => {
          this.successMessage = 'User created successfully!';
          this.errorMessage = '';
          this.userForm.reset();
        },
        error: (err) => {
          this.errorMessage = err.error?.message || 'Failed to create user';
          this.successMessage = '';
        }
      });
    } else {
      this.errorMessage = 'Please correct the validation errors.';
    }
  }
}
