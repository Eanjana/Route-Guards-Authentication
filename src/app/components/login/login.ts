import { Component, inject } from '@angular/core';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  private auth = inject(Auth);
  private router = inject(Router);

  loginAsAdmin(){
    this.auth.loginAsAdmin();
    this.router.navigateByUrl('/dashboard');
  }

  loginAsUser(){
    this.auth.loginAsUser();
    alert('Access Denied! Users cannot access dashboard');
    this.router.navigateByUrl('/');

  }
}
