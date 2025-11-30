import { Component, OnInit, ViewChild  } from '@angular/core';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { Router } from '@angular/router';
//import * as jsPDF from 'jspdf'; 
import 'jspdf-autotable';

@Component({
  selector: 'app-msg',
  templateUrl: './msg.component.html',
  styleUrls: ['./msg.component.css']
})
export class msgComponent implements OnInit {
  ngOnInit(): void {
    
  }
  constructor(){
    
  }
}