import { Component, inject, OnInit } from '@angular/core';
import { ListUserResponse, ListUserInterface } from '../../interfaces/users'
import { Auth } from '../../services/auth'
import { Http } from '../../services/http'
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs'
import { UserCard } from '../user-card/user-card';


@Component({
  selector: 'app-user-list',
  imports: [UserCard],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements OnInit {

  auth = inject(Auth);
  request = inject(Http);
  apiUrl = `${environment.apiUrl}/users`
  headers = this.auth.getAuthHeaders();
  userList: ListUserInterface[] = []

  ngOnInit() {
    console.log("INIT");
    this.loadUsers()
  }

  userListRequest(): Observable<ListUserResponse> {
    return this.request.get(this.apiUrl, this.headers)
  }

  loadUsers() {
    console.log("Loading Users...")
    this.userListRequest().subscribe({
      next: (response) => {
        if (response.success) {
          console.log("SUCCESS", response)
          this.userList = response.data;
        }
      },
      error: (error) => {
        console.log(`Error: ${error}`);

      }
    })
  }


}


