import { Injectable } from '@angular/core';
import { FirebaseService } from './firebase.service';
import { Router } from '@angular/router';
import { onAuthStateChanged, User } from 'firebase/auth';
import { getAuth } from 'firebase/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private auth = getAuth();

  constructor(private firebaseService: FirebaseService, private router: Router) {}

  async loginWithGoogle() {
    const user = await this.firebaseService.loginWithGoogle();
    localStorage.setItem('user', JSON.stringify(user));
    this.router.navigate(['/menu']);
  }

  async loginWithEmail(email: string, password: string) {
    const user = await this.firebaseService.loginWithEmail(email, password);
    localStorage.setItem('user', JSON.stringify(user));
    this.router.navigate(['/menu']);
  }

  async getCurrentUser(): Promise<User | null> {
    return new Promise((resolve) => {
      onAuthStateChanged(this.auth, (user) => resolve(user));
    });
  }

  logout() {
    localStorage.removeItem('user');
    this.firebaseService.logout();
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    const user = localStorage.getItem('user');
    return !!user;
  }
}
