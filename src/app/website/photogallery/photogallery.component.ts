import { Component, EventEmitter,ViewChild, OnInit, HostListener  } from '@angular/core';
 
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
  selector: 'app-photogallery',
  templateUrl: './photogallery.component.html',
  styleUrls: ['./photogallery.component.css']
})
export class PhotogalleryComponent implements OnInit {
 
  public expanded: boolean;
  public expandedChange: EventEmitter<boolean> = new EventEmitter();

  constructor(private router:Router,private http: HttpClient, private formBuilder: FormBuilder, private service: CommonServices, private sanitizer: DomSanitizer) { }

// Timeline 1

  show = false;
  buttonName = 'Show';
  hide: any;
  gallerylist:any=[];
  desclist:any=[];
 
  imgglr: boolean = true;

  toggle() {
  this.show = !this.show
  this.expanded = !this.expanded;
  this.expandedChange.next(this.expanded);

  if(this.show) {
  this.buttonName = 'Hide'
  console.log(this.show)
  }
  else {
  this.buttonName = 'Show'
  }
  }

// Timeline 2
  show2 = false;
  buttonName2 = 'Show';
  hide2: any;

  toggle2() {
  this.show2 = !this.show2

  if(this.show2) {
  this.buttonName2 = 'Hide2'
  console.log(this.show2)
  }
  else {
  this.buttonName2 = 'Show2'
  }
  }
// Timeline 3
  show3 = false;
  buttonName3 = 'Show';
  hide3: any;

  toggle3() {
  this.show3 = !this.show3

  if(this.show3) {
  this.buttonName3 = 'Hide3'
  console.log(this.show3)
  }
  else {
  this.buttonName3 = 'Show3'
  }
  }
  @ViewChild('PhotoModal') public PhotoModal: ModalDirective;
  @ViewChild('PhotoViewModal') public PhotoViewModal: ModalDirective;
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
    req.INPUT_01 = "Photo Gallery";
    req.INPUT_03 = year;
 
    
    this.service.postDataHome(req, "GalleryPhotosGet").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.gallerylist = data.Details;
       
      }
      else {
       
      }
    });

  
  }
url:any;
  PhotoModelShow(url)
  {
    this.url=url;
    this.PhotoModal.show();
  
  }
  gname:any;
  photoslist:any[];
  Gallerydata(val,year)
  {
   


    const req = new InputRequest(); 
 

    req.TYPEID = "206";
    req.INPUT_01 = "Photo Gallery";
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
  yearlist:any[];
  LoadGalleryyear()
  {
    const req = new InputRequest(); 
 
    req.TYPEID = "GALLERY_TYPE_YEAR";
    req.INPUT_01 = "Photo Gallery";
    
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
    req.INPUT_02 = "Photo Gallery";
    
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
    req.INPUT_01 = "Photo Gallery";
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
  ImgClose()
  {
    this.imgView = false;
    this.imgOnlyView = true;
  }
  tempplist:any[];
  ImgClick(path,i)
  {
    debugger;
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
