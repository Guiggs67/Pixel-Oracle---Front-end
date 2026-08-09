import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterOutlet, NavigationEnd, Router } from '@angular/router';
import { SidebarComponent } from './shared/components/sidebar/sidebar.component';
import { TopbarComponent } from './shared/components/topbar/topbar.component';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, TopbarComponent, CommonModule],
  template: `
  <div class="po-bg"></div>

  <div *ngIf="mostrarLayoutInterno" class="po-app">
    <app-sidebar></app-sidebar>
    <app-topbar></app-topbar>
    <main class="po-main">
      <router-outlet />
    </main>
  </div>

  <div *ngIf="!mostrarLayoutInterno" class="po-publico">
    <router-outlet />
  </div>
`,
 styles: [`
  :host { display: block; min-height: 100vh; }

  .po-publico {
    position: relative;
    z-index: 1;
    min-height: 100vh;
  }

  .po-app {
    display: grid;
    grid-template-columns: 232px 1fr;
    grid-template-rows: 68px 1fr;
    grid-template-areas:
      "sidebar topbar"
      "sidebar main";
    min-height: 100vh;
    position: relative;
    z-index: 2;
  }

  .po-bg {
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    background:
      radial-gradient(900px circle at 15% 0%, rgba(0,230,118,.08), transparent 55%),
      radial-gradient(800px circle at 100% 100%, rgba(255,214,0,.05), transparent 55%),
      linear-gradient(180deg, #0b1220 0%, #0f172a 100%);
  }

  .po-main {
    grid-area: main;
    padding: 32px 36px;
    overflow-y: auto;
  }

  @media (max-width: 900px) {
    .po-app {
      grid-template-columns: 1fr;
      grid-template-areas: "topbar" "main";
    }
  }
`]
})
export class AppComponent implements OnInit {
  mostrarLayoutInterno = false;

  private rotasInternas = ['/dashboard', '/novo-projeto', '/historico', '/config'];

  constructor(private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
   this.verificarRota(this.router.url);

    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.verificarRota(event.urlAfterRedirects); 
    });
  }

  verificarRota(url: string) {
    this.mostrarLayoutInterno = this.rotasInternas.some(rota => url.startsWith(rota));
    this.cdr.detectChanges(); 4
    }
}