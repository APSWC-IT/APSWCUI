import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pagenotfound',
  templateUrl: './pagenotfound.component.html',
  styleUrls: ['./pagenotfound.component.css']
})
export class PagenotfoundComponent implements OnInit {

  constructor(private _router: Router) { }

  ngOnInit(): void {
  }

  NavigateHome(){
   this._router.navigate(["/Home"]);
  }

}
