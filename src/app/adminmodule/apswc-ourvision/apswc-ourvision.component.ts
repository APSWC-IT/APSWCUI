import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Editor, Toolbar, Validators } from 'ngx-editor';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
 
@Component({
  selector: 'app-apswc-ourvision',
  templateUrl: './apswc-ourvision.component.html',
  styleUrls: ['./apswc-ourvision.component.css']
})
export class ApswcOurvisionComponent implements OnInit {
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  editor: Editor;
  toolbar: Toolbar = [
    ["bold", "italic"],
    ["underline", "strike"],
    ["code", "blockquote"],
    ["ordered_list", "bullet_list"],
    [{ heading: ["h1", "h2", "h3", "h4", "h5", "h6"] }],
    ["link", "image"],
    ["text_color", "background_color"],
    ["align_left", "align_center", "align_right", "align_justify"]
  ];


  formedit = true;
  formourvision: FormGroup;
  ourvision: string;
  divourvision: string;
  constructor(private router:Router,private http: HttpClient, private service: CommonServices) { }

  ngOnInit(): void {
    this.editor = new Editor();
    this.formourvision = new FormGroup({
      ourvision: new FormControl("", Validators.required())

    });
    this.getcontentdata();
  }

  getcontentdata() {
    this.service.getDataHome("GetHomePageConent").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.divourvision = data.Details[0]["ouR_VISION"];

        if (!this.divourvision) {
          this.formedit = false;
        }
        else {
          this.formedit = true;
        }
      }
      else {
        Swal.fire('error', data.statusmessage, 'error');
      }
    });
  }
  apswcedit() {
    this.formedit = false;
  }
  onSubmit() {
    if (!this.formourvision.value.ourvision) {
      Swal.fire('info', 'Please Enter the our objective', 'info');
      return;
    }
    if (this.formourvision.value.ourvision.length < 150) {
      Swal.fire('info', 'Please Enter our objective minimum 150 characters', 'info');
      return;
    }
    const req = new InputRequest();   
    req.DIRECTION_ID = "3";
    req.TYPEID = "UPD_VISION";
    req.INPUT_01 = this.formourvision.value.ourvision;
    this.service.postData(req, "HomePageConentInsert").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('info', data.StatusMessage, 'info');

        this.getcontentdata();
      }
      else {
        Swal.fire('error', data.StatusMessage, 'error');
      }
    });
  }

}
