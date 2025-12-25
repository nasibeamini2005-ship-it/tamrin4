import { Injectable } from '@angular/core';
import { MemberItem } from './members-page';

@Injectable({
  providedIn: 'root',
})
export class MembersService {

  private data: MemberItem[] = [
    { id: 110, firstname: 'نگار', lastname: 'احدی', nationality: 4051574047 },
    { id: 111, firstname: 'بهار', lastname: 'یاوری', nationality: 4051573447 },
    { id: 112, firstname: 'سحر', lastname: 'بهمنی', nationality: 4041573447 },
    { id: 113, firstname: 'مونا', lastname: 'محمدی', nationality: 4045573447 },
    { id: 114, firstname: 'سنا', lastname: 'حسنی', nationality: 4045573478 }

  ];
  list() {
    return [...this.data]
  }
  add(item: MemberItem) {
    this.data.push(item);
  }

  edit(item: MemberItem) {
    const index = this.data.findIndex(m => m.id == item.id);
    if (index != -1) {
      this.data[index].firstname = item.firstname;
      this.data[index].lastname = item.lastname;
      this.data[index].nationality = item.nationality;
    }
  }
  remove(item: MemberItem) {
    const index = this.data.findIndex(m => m.id == item.id);
    if (index != -1) {
       this.data = this.data.filter(m => m.id != item.id);
    }
  }
}
