import { Component, OnDestroy, ChangeDetectorRef } from '@angular/core'; // ✅ ChangeDetectorRef
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ReportService } from '../../services/report.service';

@Component({
  selector: 'app-novo-projeto',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './novo-projeto.component.html',
  styleUrls: ['./novo-projeto.component.css']
})
export class NovoProjetoComponent implements OnDestroy {
  projeto = {
    nome: '',
    genero: '',
    plataforma: '',
    ideia: '',
    orcamento: 0,
    time: 0,
    prazo: 0
  };

  generos     = ['Selecione...', 'RPG', 'Plataforma', 'Roguelike', 'Puzzle', 'Arcade', 'Ação', 'Aventura', 'Estratégia'];
  plataformas = ['Selecione...', 'PC (Steam)', 'Mobile (iOS/Android)', 'Console', 'Web (Navegador)'];

  isLoading    = false;
  mensagemErro = '';
  resultado: any = null;

  private timeoutId: ReturnType<typeof setTimeout> | null = null;

constructor(
  private cdr: ChangeDetectorRef,
  private reportService: ReportService
) {}

  ngOnDestroy() {
    if (this.timeoutId) clearTimeout(this.timeoutId);
  }

  // ---------- lógica de análise fictícia ----------



  // ---------- ações ----------

  onSubmit() {

  this.mensagemErro = '';
  this.resultado = null;

  // Validações
  if (!this.projeto.nome || this.projeto.nome.trim().length < 3) {
    this.mensagemErro =
      '! Informe o nome do jogo (mínimo 3 caracteres)';
    return;
  }

  if (
    !this.projeto.genero ||
    this.projeto.genero === 'Selecione...'
  ) {
    this.mensagemErro =
      '! Selecione um gênero para o jogo';
    return;
  }

  if (
    !this.projeto.plataforma ||
    this.projeto.plataforma === 'Selecione...'
  ) {
    this.mensagemErro =
      '! Selecione uma plataforma';
    return;
  }

  if (
    !this.projeto.ideia ||
    this.projeto.ideia.trim().length < 20
  ) {
    this.mensagemErro =
      '! Descreva a ideia do jogo (mínimo 20 caracteres)';
    return;
  }

  if (!this.projeto.orcamento || this.projeto.orcamento <= 0) {
    this.mensagemErro =
      '! Informe um orçamento válido';
    return;
  }

  if (!this.projeto.time || this.projeto.time <= 0) {
    this.mensagemErro =
      '! Informe o tamanho do time';
    return;
  }

  if (!this.projeto.prazo || this.projeto.prazo <= 0) {
    this.mensagemErro =
      '! Informe o prazo em meses';
    return;
  }

  this.isLoading = true;

  this.cdr.detectChanges();

  this.reportService.gerarRelatorio({

    titulo: this.projeto.nome,

    descricao: this.projeto.ideia,

    price_brl: this.projeto.orcamento,

    genres: [this.projeto.genero],

    categories: ['Um jogador'],

    release_year: new Date().getFullYear(),

    platforms: 1,

    supported_languages: 3,

    achievements: 20,

    indie: true,

    coming_soon: false,

    controller_support: 'full'

  }).subscribe({

    next: (response: any) => {

      console.log(response);

      const previsao =
        response.predicao_ml.previsao_pixel_oracle;

      const score =
        previsao.chance_sucesso_estimada_pct;

      this.resultado = {

        nome: this.projeto.nome,

        score: score,

        corScore:
          score >= 75
            ? '#00e676'
            : score >= 50
            ? '#ffd600'
            : '#ff5252',

        risco:
          previsao.risco_comercial,

        resumo:
          response.insights?.resumo,

        dicas:
          response.insights?.dicas || [],

        fonte:
          response.insights?.fonte,

        genero:
          this.projeto.genero,

        plataforma:
          this.projeto.plataforma,

        time:
          this.projeto.time,

        prazo:
          this.projeto.prazo,

        orcamento:
          this.projeto.orcamento

      };

      this.isLoading = false;

      this.cdr.detectChanges();

    },

    error: (err) => {

      console.error(err);

      this.isLoading = false;

      this.mensagemErro =
        'Erro ao conectar com a API do Pixel Oracle';

      this.cdr.detectChanges();

    }

  });

}

  cancelarAnalise() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId); // cancela o timer antes de disparar
      this.timeoutId = null;
    }
    this.isLoading    = false;
    this.resultado    = null;     // garante que resultado não aparece
    this.mensagemErro = '';
    this.cdr.detectChanges();     // ✅ força a tela voltar ao formulário
  }

  resetarFormulario() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
    this.resultado    = null;
    this.projeto      = { nome: '', genero: '', plataforma: '', ideia: '', orcamento: 0, time: 0, prazo: 0 };
    this.mensagemErro = '';
    this.isLoading    = false;
    this.cdr.detectChanges();     // ✅ força a tela voltar ao formulário
  }
}