import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'] 
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) { this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

  }

  onSubmit() {
    this.errorMessage = '';
    
    if (this.loginForm.invalid) {
      if (this.loginForm.get('email')?.errors) {
        this.errorMessage = '! Insira um e-mail válido.';
      } else if (this.loginForm.get('password')?.errors) {
        this.errorMessage = '! A senha precisa ter ao menos 6 caracteres.';
      }
      return;
    }

    const { email, password } = this.loginForm.value;
    this.isLoading = true;

    // Simulação
    setTimeout(() => {

      this.isLoading = false;

      console.log('[PixelOracle] Login attempt', {
        email,
        password
      });

      // Redireciona para dashboard
      this.router.navigate(['/dashboard']);

    }, 900);
  }
}