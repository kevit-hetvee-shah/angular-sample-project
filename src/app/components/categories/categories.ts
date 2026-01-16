import { Component, inject, OnInit } from '@angular/core';
import { Http } from '../../services/http';
import { Auth } from '../../services/auth';
import { RouterLink } from '@angular/router';
import { Observable, map } from 'rxjs';
import { CategoryInterface, ListCategoriesResponse } from '../../interfaces/categories';
import { environment } from '../../../environments/environment';
import { AsyncPipe } from '@angular/common';
import { PaginatedResponseInterface } from '../../interfaces/pagination';
@Component({
  selector: 'app-categories',
  imports: [AsyncPipe, RouterLink],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories implements OnInit {
  request = inject(Http);
  auth = inject(Auth);
  displayCategories: boolean = true;

  categories$ !: Observable<PaginatedResponseInterface<CategoryInterface>>;


  getCategories(): Observable<ListCategoriesResponse> {
    return this.request.get<ListCategoriesResponse>(`${environment.apiUrl}/categories`, this.auth.getAuthHeaders())
  }

  ngOnInit() {
    this.categories$ = this.getCategories().pipe(
      map((res: ListCategoriesResponse) => { console.log(res); return res.data })
    );
  }

  categoryBarToggle() {
    this.displayCategories = !this.displayCategories;

  }


}
