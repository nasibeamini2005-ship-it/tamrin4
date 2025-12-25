import { Injectable } from '@angular/core';
import { BookItem } from './books-page';

@Injectable({
  providedIn: 'root',
})
export class BooksService {
  private data: BookItem[] = [
    { id: 1, title: 'معماری کامپیوتر', writer: 'هادی یوسفی', publisher: 'پوران پژوهش', price: 549000 },
    { id: 2, title: 'زبان تخصصی کامپیوتر', writer: 'بابک کاظم ارگی', publisher: 'مدرسان شریف', price: 41000 },
    { id: 3, title: 'Python', writer: 'حمید رضا طالبی', publisher: 'دیباگران تهران', price: 220000 },
    { id: 4, title: 'برنامه نویسی به زبان C', writer: 'عین الله جعفرنژاد‌قمی', publisher: 'علوم رایانه', price: 650000 },
    { id: 5, title: 'برنامه‌نویسی به زبان ++C', writer: 'عین الله جعفرنژاد‌قمی', publisher: 'علوم رایانه', price: 500000 },
    { id: 7, title: 'مدارهای منطقی', writer: 'موریس مانو', publisher: 'مرکز نشر دانشگاهی', price: 450000 }
  ];
  list() {
    return [...this.data];
  }
  add(item: BookItem) {
    this.data.push(item);
  }
  edit(item: BookItem) {
    const index = this.data.findIndex(b => b.id == item.id);
    if (index != -1) {
      this.data[index].title = item.title;
      this.data[index].writer = item.writer;
      this.data[index].publisher = item.publisher;
      this.data[index].price = item.price;
    }
  }
  remove(item: BookItem) {
    const index = this.data.findIndex(b => b.id == item.id);
    if (index != -1) {
      this.data = this.data.filter(b => b.id != item.id);
       }
  }
}
