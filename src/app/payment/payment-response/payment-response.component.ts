import { Component, OnInit } from '@angular/core';
import {ActivatedRoute} from '@angular/router';
@Component({
  selector: 'app-payment-response',
  templateUrl: './payment-response.component.html',
  styleUrls: ['./payment-response.component.css']
})
export class PaymentResponseComponent implements OnInit {

  constructor(private route:ActivatedRoute) { }
  category:any;
  ngOnInit(): void 
  {
    this.route.queryParams.subscribe(params => {
      console.log(params); // { category: "fiction" }
      this.category = params.category;
      console.log(this.category); // fiction
    }
  );
  }
}
