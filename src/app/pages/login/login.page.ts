import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss']
})
export class LoginPage {
  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) {}

  async loginEmail() {
    await this.auth.loginWithEmail(this.email, this.password);
  }

  async loginGoogle() {
    await this.auth.loginWithGoogle();
  }

  continueGuest() {
    localStorage.setItem('guest', 'true');
    this.router.navigate(['/menu']);
  }
}
