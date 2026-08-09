  import { Component } from '@angular/core';
  import { CommonModule } from '@angular/common';
  import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
  import { RouterModule, Router } from '@angular/router';

  @Component({
    selector: 'app-cadastro',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    templateUrl: './cadastro.component.html',
    styleUrls: ['./cadastro.component.css']
  })
  export class CadastroComponent {
    cadastroForm: FormGroup;
    isLoading = false;
    errorMessage = '';

    static senhasIguais(control: AbstractControl): ValidationErrors | null {
      const senha = control.get('senha');
      const confirmarSenha = control.get('confirmarSenha');
      
      if (senha && confirmarSenha && senha.value !== confirmarSenha.value) {
        return { senhasDiferentes: true };
      }
      return null;
    }

    constructor(
      private fb: FormBuilder,
      private router: Router
    ) {
      this.cadastroForm = this.fb.group({
        nome: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(60)]],
        email: ['', [Validators.required, Validators.email, Validators.maxLength(120)]],
        senha: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(120)]],
        confirmarSenha: ['', [Validators.required]],
        aceitaTermos: [false, [Validators.requiredTrue]]
      }, { validators: CadastroComponent.senhasIguais });
    }

    onSubmit() {
      this.errorMessage = '';

      if (this.cadastroForm.invalid) {
        if (this.cadastroForm.get('nome')?.invalid) {
          this.errorMessage = '! Informe seu nome de dev (mínimo 2 caracteres).';
        } else if (this.cadastroForm.get('email')?.invalid) {
          this.errorMessage = '! Insira um e-mail válido.';
        } else if (this.cadastroForm.get('senha')?.invalid) {
          this.errorMessage = '! A senha precisa ter ao menos 6 caracteres.';
        } else if (this.cadastroForm.hasError('senhasDiferentes')) {
          this.errorMessage = '! As senhas não coincidem.';
        } else if (this.cadastroForm.get('aceitaTermos')?.invalid) {
          this.errorMessage = '! Você precisa aceitar os termos de uso.';
        }
        return;
      }

      const { nome, email, senha, aceitaTermos } = this.cadastroForm.value;

      this.isLoading = true;

      setTimeout(() => {
        this.isLoading = false;
        console.log('[PixelOracle] Cadastro attempt', { nome, email, senha, aceitaTermos });
        
        alert('Cadastro realizado com sucesso! Faça login para continuar.');
        this.router.navigate(['/login']);
      }, 900);
    }
  }