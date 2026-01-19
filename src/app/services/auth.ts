import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  

  private role: 'ADMIN' | 'USER' | null = null;


  loginAsAdmin(){
    this.role = 'ADMIN';
  }

  loginAsUser(){
    this.role = 'USER';
  }

  logOut(){
    this.role = null;
  }

  isAdmin(): boolean {
    return this.role === 'ADMIN';
  }

  isLoggedIn(): boolean{
    return this.role !== null;
  }
  
}
