import { Component, input } from '@angular/core';
import { RouterLink } from "@angular/router";
import { ListUserInterface } from '../../interfaces/users';
@Component({
  selector: 'app-user-card',
  imports: [RouterLink],
  templateUrl: './user-card.html',
  styleUrl: './user-card.css',
})
export class UserCard {
  user = input.required<ListUserInterface>()
}
