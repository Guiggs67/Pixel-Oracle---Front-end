import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
//dados ficticios...
  userName = 'Negret Dev';
  
  kpis = {
    analyses: 12,
    avgScore: 73,
    bestProject: 'PIXEL QUEST',
    bestScore: 91,
    monthlyGrowth: '+3'
  };
  
  recommendedEngines = [
    { name: 'Godot Engine', percentage: 85, width: '85%' },
    { name: 'Unity', percentage: 60, width: '60%' },
    { name: 'GameMaker S2', percentage: 40, width: '40%' }
  ];
  
  recentAnalyses = [
    { name: 'Pixel Quest', genre: 'RPG', engine: 'Godot', score: 91, date: '3 dias atrás', badgeClass: 'po-badge' },
    { name: 'Floresta Sombria', genre: 'Plataforma', engine: 'Unity', score: 78, date: '1 semana atrás', badgeClass: 'po-badge po-badge-y' },
    { name: 'Space Drifter', genre: 'Arcade', engine: 'Godot', score: 52, date: '2 semanas atrás', badgeClass: 'po-badge po-badge-r' }
  ];
}