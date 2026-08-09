import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-historico',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './historico.component.html',
  styleUrls: ['./historico.component.css']
})
export class HistoricoComponent {

  historico = [
    {
      id: 1,
      nome: 'Pixel Quest',
      genero: 'RPG',
      engine: 'Godot 4',
      score: 91,
      risco: 'BAIXO',
      data: '06/05/26',
      badgeScore: 'po-badge',
      badgeRisco: 'po-badge po-badge-y'
    },
    {
      id: 2,
      nome: 'Floresta Sombria',
      genero: 'Plataforma',
      engine: 'Unity',
      score: 78,
      risco: 'MÉDIO',
      data: '02/05/26',
      badgeScore: 'po-badge po-badge-y',
      badgeRisco: 'po-badge po-badge-y'
    },
    {
      id: 3,
      nome: 'Space Drifter',
      genero: 'Arcade',
      engine: 'Godot 4',
      score: 52,
      risco: 'ALTO',
      data: '25/04/26',
      badgeScore: 'po-badge po-badge-r',
      badgeRisco: 'po-badge po-badge-r'
    },
    {
      id: 4,
      nome: 'Alchemist Tale',
      genero: 'Puzzle',
      engine: 'Unity',
      score: 84,
      risco: 'BAIXO',
      data: '18/04/26',
      badgeScore: 'po-badge',
      badgeRisco: 'po-badge po-badge-y'
    }
  ]; 

  verDetalhes(id: number) {
    console.log('Ver detalhes da análise:', id);
  }
}