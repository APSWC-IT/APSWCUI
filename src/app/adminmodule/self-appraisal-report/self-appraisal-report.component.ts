import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup,FormArray, Validators } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { DigiServices } from 'src/app/Services/Digilocker.services';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import Swal from 'sweetalert2'; 

@Component({
  selector: 'app-self-appraisal-report',
  templateUrl: './self-appraisal-report.component.html',
  styleUrls: ['./self-appraisal-report.component.css']
})
export class SelfAppraisalReportComponent implements OnInit {
  SelfAppraisalForm: FormGroup;
  safsubmitted: boolean =false;

  constructor( private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,

    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter,) 
    { 


    }

   
  ngOnInit(): void { 

    this.SelfAppraisalForm = this.formBuilder.group({
      duties: [''],
      threeA: [''],
      threeB: [''],
      four: [''],
      five: [''],
      six: [''],
      seven: [''],
      eight: [''],
    });

    this.SelfAppraisalForm = this.formBuilder.group({      
      worktask: new FormArray([
        this.formBuilder.group({
          task: ['', Validators.required],
          pryrPhy: ['', Validators.required],
          pryrfina: [null, Validators.required],
          pryrper: [''],
          achfina: ['', Validators.required],
          achphy: [''],
          achper: ['', Validators.required],
          remarks: ['', Validators.required]
          
        })
      ])
    });
  } 

  get saf() { return this.SelfAppraisalForm.controls; }
  get f() { return this.saf.worktask as FormArray; }

  AddFalimy() {
    this.f.push(this.formBuilder.group({
      task: ['', Validators.required],
      pryrPhy: ['', Validators.required],
      pryrfina: [null, Validators.required],
      pryrper: [''],
      achfina: ['', Validators.required],
      achphy: [''],
      achper: ['', Validators.required],

      
      remarks: ['', Validators.required]
      
    }));
  }

  RemoveFalimy(index) {
    this.f.removeAt(index);
  }

}
