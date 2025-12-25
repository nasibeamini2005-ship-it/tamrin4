import { Component, inject, OnInit } from '@angular/core';
import { MembersService } from './members-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-members-page',
  imports: [FormsModule],
  templateUrl: './members-page.html',
  styleUrl: './members-page.scss',
})
export class MembersPage implements OnInit {
  save() {
    this.membersService.add(this.item);
    this.memberRefresh();
    this.state = 'list';
  }
  ngOnInit(): void {
    this.memberRefresh();
  }
  member: MemberItem[] = [];
  item: MemberItem = {
    id: 0,
    firstname: '',
    lastname: '',
    nationality: 0
  }
  membersService = inject(MembersService);
  state:string='list';
  memberRefresh() {
    this.member = this.membersService.list();
  }
  add() {
    this.state='add';
    this.membersService.add(this.item);
    this.memberRefresh();
  }
  cancle() {
    this.state = 'list';
  }
}
export interface MemberItem {
  id: number;
  firstname: string;
  lastname: string;
  nationality: number;

}