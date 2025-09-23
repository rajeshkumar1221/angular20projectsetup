import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Master } from '../../services/master';

@Component({
  selector: 'app-user',
  imports: [FormsModule],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User implements OnInit {
  http = inject(HttpClient);
  masterService = inject(Master);
  userObj:any = {
    "userId":0,
    "emailId":"",
    "password":"",
    "fullName":"",
    "mobileNo":""
  };
  usersList:any[] = [];
  pageTitle = "User List";
  constructor() { }
  ngOnInit(): void {
    this.getUsers();
    debugger;
    const sum = this.masterService.getSum(10,20);
    console.log("Sum is "+sum);
  }
  getUsers() {
    // this.http.get("https://api.freeprojectapi.com/api/GoalTracker/getAllUsers").subscribe((res:any) => {
    //   this.usersList = res;
    // })
    this.masterService.getUsers().subscribe((res:any) => {
      this.usersList = res;
    })
  }
  addSaveUser() {
    debugger;
    this.http.post("https://api.freeprojectapi.com/api/GoalTracker/register",this.userObj).subscribe({
      next:(result) => {
        alert("User added successfully");
        this.getUsers();
      },
      error:(error) => {
        alert("Error while adding user");
      }
    })  
  }
  editUser(user:any) {
    this.userObj = user;
  }
  deleteUser(userId:number) {
    if(confirm("Are you sure to delete this user?")) {
      this.http.delete("https://api.freeprojectapi.com/api/GoalTracker/deleteUser?userId="+userId).subscribe({
        next:(result) => {
          alert("User deleted successfully");
          this.getUsers();
        },
        error:(error) => {
          alert("Error while deleting user");
        }
      })
    }
  } 
}
