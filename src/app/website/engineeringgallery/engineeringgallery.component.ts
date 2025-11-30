import { Component, EventEmitter,ViewChild, OnInit,HostListener } from '@angular/core';
 
import { HttpClient } from '@angular/common/http';
import { User, Gallery } from 'src/app/Interfaces/user';
import { from } from 'rxjs';
import Swal from 'sweetalert2';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';

@Component({
  selector: 'app-engineeringgallery',
  templateUrl: './engineeringgallery.component.html',
  styleUrls: ['./engineeringgallery.component.css']
})
export class EngineeringgalleryComponent implements OnInit {

  allg = true;

  show = false;
  buttonName = 'Show';
  hide: any;
  gallerylist:any=[];
  desclist:any=[];
 
  imgglr: boolean = true;
  constructor(private router:Router,private http: HttpClient, private formBuilder: FormBuilder, private service: CommonServices, private sanitizer: DomSanitizer) { }

  currentyear:any;
  ngOnInit(): void {

    let now: Date = new Date();
    
    this.currentyear = now.getFullYear();
    this.getGalleryImages(this.currentyear);
   // this.LoadGalleryyear();
    //this.Loadlist();
    this.GalleryList1(this.currentyear);
  }
 
  getGalleryImages(year) {
    // this.service.getData("GetGalleryImages").subscribe(data => {
    //   if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
    //     this.gallerylist = data.Details;
    //     console.log(this.gallerylist);
    //   }
    //   else {
    //     //Swal.fire('error', data.StatusMessage, 'error');
    //   }
    // });
this.resetall();
this.imgglr=true;
    this.GalleryList1(year);
    const req = new InputRequest(); 
 

    req.TYPEID = "206";
    req.INPUT_01 = "Engineering Works Gallery";
    req.INPUT_03 = year;
 
    
    this.service.postDataHome(req, "GalleryPhotosGet").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.gallerylist = data.Details;
       
      }
      else {
        
      }
    });
  }
  @ViewChild('PhotoModal') public PhotoModal: ModalDirective;
  @ViewChild('PhotoViewModal') public PhotoViewModal: ModalDirective;
  gname:any;
  photoslist:any[];
  Gallerydata(val,year)
  {
   


    const req = new InputRequest(); 
 

    req.TYPEID = "206";
    req.INPUT_01 = "Engineering Works Gallery";
    req.INPUT_02 = val;
     req.INPUT_03 = year;
    
    this.service.postDataHome(req, "GalleryPhotosGet").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.photoslist = data.Details;
        this.gname=val;
        this.imgglr=false;
     
      }
      else {
        //Swal.fire('error', data.StatusMessage, 'error');
      }
    });
    req.TYPEID = "207";
    this.service.postDataHome(req, "GalleryPhotosGet").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.desclist = data.Details;
        
        this.imgglr=false;
     
      }
      else {
        //Swal.fire('error', data.StatusMessage, 'error');
      }
    });
  }
  Back()
  {
    this.imgglr=true;
  }

  url:any;
  PhotoModelShow(url)
  {
    this.url=url;
    this.PhotoModal.show();
  
  }
  yearlist:any[];
  LoadGalleryyear()
  {
    const req = new InputRequest(); 
 
    req.TYPEID = "GALLERY_TYPE_YEAR";
    req.INPUT_01 = "Engineering Works Gallery";
    
    this.service.postDataHome(req, "GalleryPhotosGet").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.yearlist = data.Details;

     
      }
      else {
        //Swal.fire('error', data.StatusMessage, 'error');
      }
    });
  }
  gallist:any[];

  Loadlist()
  {
    const req = new InputRequest(); 
 

    req.TYPEID = "GALLERY_TYPE";
    req.INPUT_02 = "Engineering Works Gallery";
    
    this.service.postDataHome(req, "GalleryPhotosGet").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.gallist = data.Details;

     
      }
      else {
        //Swal.fire('error', data.StatusMessage, 'error');
      }
    });
  }
  plist:any[];



  resetall()
  {
    this.photoslist=[];
    this.plist=[];
     
  }
  GalleryList1(year)
  {
    const req = new InputRequest(); 
 

    req.TYPEID = "205";
    req.INPUT_01 = "Engineering Works Gallery";
     
    req.INPUT_02 = year;
    
    this.service.postDataHome(req, "GalleryPhotosGet").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.plist = data.Details;

     
      }
      else {
        //Swal.fire('error', data.StatusMessage, 'error');
      }
    });
  }


  imgView: boolean = false;
  imgOnlyView: boolean;
  imgPath:any;
  imgDesc:any;
  index:any = 0;
  tempplist:any[];
  ImgClose()
  {
    this.imgView = false;
    this.imgOnlyView = true;
  }
  ImgClick(path,i)
  {
    //this.imgView = true;
    //this.imgOnlyView = false;
    this.imgPath = path;
    this.index = i;
    this.tempplist = this.photoslist.filter(doc => doc.iteM_PATH == this.imgPath); 
    this.imgDesc = this.tempplist[0].iteM_DESCRIPTION;
    this.PhotoViewModal.show();
  }
  NxtClick()
  {
    
    let rowNo = this.index;
    if(rowNo  != this.photoslist.length - 1)
    {
    this.index = rowNo+1;
    this.imgDesc = this.photoslist[rowNo+1].iteM_DESCRIPTION;
    this.imgPath = this.photoslist[rowNo+1].iteM_PATH;
    }
  }
  PrevClick()
  {
    
    let rowNo = this.index;
    if(rowNo  != 0)
    {
    this.index = rowNo-1;
    this.imgDesc = this.photoslist[rowNo-1].iteM_DESCRIPTION;
    this.imgPath = this.photoslist[rowNo-1].iteM_PATH;
    }
  }

  
  @HostListener('document:keydown.ArrowLeft', ['$event']) 
  
  @HostListener('document:keydown.ArrowRight', ['$event']) 
  onKeydownHandler(event: KeyboardEvent) {
     
      if(event.code == 'ArrowLeft')
      {
        this.PrevClick();

      }
      else{
        this.NxtClick();
      }

  }
}

