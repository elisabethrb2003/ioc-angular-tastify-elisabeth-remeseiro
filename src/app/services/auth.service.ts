import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private authenticated = signal(false);

  isAuthenticated = this.authenticated.asReadonly();

  private readonly demoUsername = 'tastify';
  private readonly demoPassword = 'tastify123';

  login(username: string, password: string): boolean {
    if (
      username === this.demoUsername &&
      password === this.demoPassword
    ) {
      this.authenticated.set(true);
      return true;
    }

    return false;
  }

  logout(): void {
    this.authenticated.set(false);
  }
}
