import { Component, inject } from '@angular/core';
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  NavigationEnd
} from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class App {
  private router = inject(Router);
  public authService = inject(AuthService);

  currentSection = 'Catàleg';

  constructor() {
    this.updateBreadcrumb();

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => this.updateBreadcrumb());
  }

  private updateBreadcrumb(): void {
    const url = this.router.url;

    if (url.startsWith('/recipes/')) {
      this.currentSection = 'Detall de la recepta';
    } else if (url.startsWith('/recipes')) {
      this.currentSection = 'Catàleg';
    } else if (url.startsWith('/login')) {
      this.currentSection = 'Iniciar sessió';
    } else if (url.startsWith('/dashboard')) {
      this.currentSection = 'El meu espai';
    } else if (url.startsWith('/help')) {
      this.currentSection = 'Ajuda';
    }
  }
}
