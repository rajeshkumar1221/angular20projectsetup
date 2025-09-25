import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Master } from '../../services/master';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
router = inject(Router)
masterservice = inject(Master);
  userObj : any = {
    userName : '',
    password : ''
  }

  onLogin(){
    debugger;
    if(this.userObj.userName == "rajeshkumar1221@gmail.com" && this.userObj.password == "admin123"){
      this.router.navigateByUrl('/admin');
      localStorage.setItem("isLoggedIn","true");
      this.masterservice.onLoginShow.next(true);
    }else{
      alert("Login Failed. Wrong Credentials");
    }
  }
}
