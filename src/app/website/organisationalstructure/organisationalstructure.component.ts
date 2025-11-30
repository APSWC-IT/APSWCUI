import { Component, OnInit, ViewChild } from '@angular/core';
import * as $ from "jquery";
import { ModalDirective } from 'ngx-bootstrap/modal';

import { InputRequest, Storagecharges } from 'src/app/Interfaces/employee';

import { CommonServices } from 'src/app/Services/common.services';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-organisationalstructure',
  templateUrl: './organisationalstructure.component.html',
  styleUrls: ['./organisationalstructure.component.css']
})
export class OrganisationalstructureComponent implements OnInit {
  ngOnInit(): void {   
    this.loadScript('./assets/web-styles/js/orgchart.js');
    this.loadScript('./assets/web-styles/js/vieworg.js'); 

  }
  public loadScript(url: string) {
    const body = <HTMLDivElement> document.body;
    const script = document.createElement('script');
    script.innerHTML = '';
    script.src = url;
    script.async = false;
    script.defer = true;
    script.type = 'text/javascript';
    body.appendChild(script);
  }
}
