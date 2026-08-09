import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-config',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './perfil-config.component.html',
  styleUrls: ['./perfil-config.component.css']
})
export class PerfilConfigComponent {
  usuario = {
    nome: 'João Dev',
    email: 'joao@indie.br'
  };

  senhaAtual = '';
  novaSenha = '';
  confirmarSenha = '';

  erroSenhaAtual = '';
  erroNovaSenha = '';
  erroConfirmarSenha = '';
  
  mensagemSucesso = '';

  constructor(private router: Router) {}

  salvarAlteracoes() {
    this.erroSenhaAtual = '';
    this.erroNovaSenha = '';
    this.erroConfirmarSenha = '';
    this.mensagemSucesso = '';

    if (this.novaSenha || this.confirmarSenha || this.senhaAtual) {
      
      if (!this.senhaAtual) {
        this.erroSenhaAtual = '❌ Digite a senha atual para confirmar a alteração!';
        return;
      }
      
      if (this.novaSenha.length < 6 && this.novaSenha !== '') {
        this.erroNovaSenha = '❌ A nova senha deve ter no mínimo 6 caracteres!';
        return;
      }
      
      if (this.novaSenha !== this.confirmarSenha) {
        this.erroConfirmarSenha = '❌ As senhas não coincidem!';
        return;
      }
    }

    console.log('Salvando alterações:', {
      nome: this.usuario.nome,
      email: this.usuario.email,
      senhaAlterada: !!this.novaSenha
    });

    if (this.novaSenha) {
      this.mensagemSucesso = '✅ Senha alterada com sucesso!';
    } else {
      this.mensagemSucesso = '✅ Perfil atualizado com sucesso!';
    }
    this.senhaAtual = '';
    this.novaSenha = '';
    this.confirmarSenha = '';

    setTimeout(() => {
      this.mensagemSucesso = '';
    }, 3000);
  }

  cancelar() {
    this.router.navigate(['/dashboard']);
  }
}