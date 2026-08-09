import { Routes } from '@angular/router';
import { BoasVindasComponent } from './pages/boas-vindas/boas-vindas.component';
import { LoginComponent } from './pages/login/login.component';
import { CadastroComponent } from './pages/cadastro/cadastro.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { NovoProjetoComponent } from './pages/novo-projeto/novo-projeto.component';
import { HistoricoComponent } from './pages/historico/historico.component';
import { PerfilConfigComponent } from './pages/perfil-config/perfil-config.component';


export const routes: Routes = [
  //rotas publicas
  {
    path: '',
    component: BoasVindasComponent,
    title: 'PixelOracle — Game Intelligence',
  },
  { path: 'login', component: LoginComponent },
  { path: 'cadastro', component: CadastroComponent },
  //ter que mudar depois para rotas protegidas
  { path: 'dashboard', component: DashboardComponent }, 
  { path: 'novo-projeto', component: NovoProjetoComponent }, 
  { path: 'historico', component: HistoricoComponent },
  { path: 'config', component: PerfilConfigComponent },
  {
    path: '**',
    redirectTo: '',
  },
];
// Rotas protegidas (requerem login)