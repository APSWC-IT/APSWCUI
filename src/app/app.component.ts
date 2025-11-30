import { Component, OnDestroy, OnInit} from '@angular/core';
import { NgxSpinnerService } from "ngx-spinner";

import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { fromEvent, Observable, Subscription } from 'rxjs';
import { CommonServices } from './Services/common.services';

//declare const gtag: Function;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent  implements OnInit{


  
constructor(private spinner: NgxSpinnerService, private router: Router
  //Duplicate-session-prevention begin
  ,private common: CommonServices
  //Duplicate-session-prevention end
) { 
  // this.router.events.pipe(
  //   filter(event => event instanceof NavigationEnd)
  // ).subscribe((event: NavigationEnd) => {
  //   /** START : Code to Track Page View  */
  //    gtag('event', 'page_view', {
  //       page_path: event.urlAfterRedirects
  //    })
  //   /** END */
  // })
}
ngOnInit(): void {

   /** spinner starts on init */
   this.spinner.show();
 

  //  this.common.initializeTabGuard();
  //  this.common.clearTabOnClose();

   setTimeout(() => {
     /** spinner ends after 5 seconds */
     this.spinner.hide();
   }, 5000);


}


}
