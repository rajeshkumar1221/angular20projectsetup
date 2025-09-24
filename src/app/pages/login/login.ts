import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
router = inject(Router)
  userObj : any = {
    userName : '',
    password : ''
  }

  onLogin(){
    debugger;
    if(this.userObj.userName == "rajeshkumar1221@gmail.com" && this.userObj.password == "admin123"){
      this.router.navigateByUrl('/admin');
      localStorage.setItem("isLoggedIn","true");
    }else{
      alert("Login Failed. Wrong Credentials");
    }
  }
}
