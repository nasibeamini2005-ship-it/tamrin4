import { Component, inject, OnInit } from '@angular/core';
import { MembersService } from './members-service';
import { FormsModule } from '@angular/forms';
import { BookItem } from '../books-page/books-page';

@Component({
  selector: 'app-members-page',
  imports: [FormsModule],
  templateUrl: './members-page.html',
  styleUrl: './members-page.scss',
})
export class MembersPage implements OnInit {
  save() {
    if (this.state == 'add') {
      this.membersService.add(this.item);
      this.memberRefresh();
      this.state = 'list';
    }
    else if (this.state == 'edit') {
      this.membersService.edit(this.item);
    }
    else if (this.state == 'remove') {
      this.membersService.remove(this.item);
    }
    this.memberRefresh();
    this.state = 'list';
  }
  ngOnInit(): void {
    this.memberRefresh();
  }
  member: MemberItem[] = [];
  item: MemberItem = {
    firstname: '',
    lastname: ''
  }
  membersService = inject(MembersService);
  state: string = 'list';
  memberRefresh() {
    this.member = this.membersService.list();
  }
  add() {
    this.state = 'add';
    this.item = {
      firstname: '',
      lastname: ''
    }
  }
  edit(member: MemberItem) {
    this.item = { ...member };
    this.state = 'edit';
  }
  remove(member: MemberItem) {
    this.item = { ...member };
    this.state = 'remove';
  }
  cancle() {
    this.state = 'list';
  }
}
export interface MemberItem {
  id?: number;
  firstname: string;
  lastname: string;
  nationality?: number;
}