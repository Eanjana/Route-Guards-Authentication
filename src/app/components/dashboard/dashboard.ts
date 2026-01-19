import { Component,inject } from '@angular/core';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {

  private auth = inject(Auth);
  private router = inject(Router);

  logOut(){
    this.auth.logOut();
    this.router.navigateByUrl('/');
  }

}
