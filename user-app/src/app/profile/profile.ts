import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-profile',

  imports: [],

  templateUrl: './profile.html',

  styleUrl: './profile.css'
})
export class ProfileComponent implements OnInit {

  user: any;

  ngOnInit() {

    this.user = JSON.parse(
      localStorage.getItem('user') || '{}'
    );

  }

}
