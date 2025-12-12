import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Route, Router, RouterLink, RouterModule } from '@angular/router';
import { AuthServiceService } from '../core/auth-service.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  constructor(private fb : FormBuilder, private auth: AuthServiceService, private router : Router){

  }
  loginForm = this.fb.group({
    username : ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(4)]]
  })
  get username(){
    return this.loginForm.get('username');
  }
  get password(){
    return this.loginForm.get('password')
  }
  onLogin(){
    if(this.loginForm.invalid){
      this.loginForm.markAllAsTouched();
      return;
    }
    const username = this.loginForm.value.username ?? "";
    const password = this.loginForm.value.password ?? "";
    console.log(username, password)
    this.auth.login(username, password).subscribe({
      next: (res: any)=>{
        if(res.success){
          this.router.navigate(['/weather']);

        }
      },
      error: (err)=>{
        window.alert(err.message)
      }
    })
  }

}
