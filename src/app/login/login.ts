import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../core/services/auth-service/auth-service';
import { FormGroup, ReactiveFormsModule, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  isRegisterMode = false;
  authForm: FormGroup;

  constructor(private _router: Router, private _authService: AuthService) {
    this.authForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)]),
      name: new FormControl('')
    });
  }

  ngOnInit(): void {
    if (this._authService.isLoggedIn()) {
      this._router.navigate(['/home']);
    }
  }

  onSubmit() {
    if (this.authForm.invalid) {
      if (this.isRegisterMode && this.authForm.get('name')?.invalid) {
        alert('Please enter your full name.');
      } else if (this.authForm.get('email')?.invalid) {
        alert('Please enter a valid email address.');
      } else if (this.authForm.get('password')?.invalid) {
        alert('Password must be at least 6 characters long.');
      }
      return;
    }

    if (this.isRegisterMode) {
      this._authService.register(this.authForm.value).subscribe({
        next: (res) => {
          alert('Account created successfully! Welcome to DevyStore.');
          this._router.navigate(['/home']);
        },
        error: (err) => {
          console.error('Registration failed', err);
          alert(err.error?.message || 'Registration failed. Please try again.');
        }
      });
    } else {
      this._authService.login(this.authForm.value).subscribe({
        next: (res) => {
          // Navigation is handled inside AuthService.login tap
        },
        error: (err) => {
          console.error('Login failed', err);
          alert(err.error?.message || 'Login failed. Please check your email and password.');
        }
      });
    }
  }

  toggleMode() {
    this.isRegisterMode = !this.isRegisterMode;
    if (this.isRegisterMode) {
      this.authForm.get('name')?.setValidators([Validators.required]);
    } else {
      this.authForm.get('name')?.clearValidators();
    }
    this.authForm.get('name')?.updateValueAndValidity();
  }

  cancel() {
    this._router.navigate(['/home']);
  }
}

