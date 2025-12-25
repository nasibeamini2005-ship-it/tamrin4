import { Component, inject, OnInit } from '@angular/core';
import { BooksService } from './books-service';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-books-page',
  imports: [FormsModule],
  templateUrl: './books-page.html',
  styleUrl: './books-page.scss',
})
export class BooksPage implements OnInit {
  save() {
    this.booksServise.add(this.item);
    this.dataRefresh();
    this.state='list';
  }
  ngOnInit(): void {
    this.dataRefresh();
  }
  data: BookItem[] = [];
  item: BookItem={
    id:0,
    title:'',
    writer:'',
    publisher:'',
    price:0
    }
  booksServise = inject(BooksService);
  state:string='list';
  dataRefresh() {
    this.data = this.booksServise.list();
  }
  add() {
    this.state='add';
    this.booksServise.add(this.item );
    this.dataRefresh();
  }
  cancle(){
    this.state='list';
  }
}

export interface BookItem {
  id: number;
  title: string;
  writer: string;
  publisher: string;
  price: number;
}