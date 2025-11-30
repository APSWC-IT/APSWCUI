import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ModalDirective } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-layout-structure',
  templateUrl: './layout-structure.component.html',
  styleUrls: ['./layout-structure.component.css']
})
export class LayoutStructureComponent implements OnInit {

  @ViewChild('receiptModal') public receiptModal: ModalDirective;
   @ViewChild('spModal') public spModal: ModalDirective;
   @ViewChild('reqModal') public reqModal: ModalDirective;
   @ViewChild('viModal') public viModal: ModalDirective;
  showloader: boolean = true;
  DepForm:FormGroup;
columnDefs = [
        { field: 'Sample One' },
        { field: 'Sample Two' },
        { field: 'Sample Three' },
        { field: 'Sample Four' },
        { field: 'Sample Five' },
        { field: 'Sample Six' }
    ];

    rowData = [
        { sampleone: 'Sample', sampletwo: 'Sample', samplethree: 'Sample', samplefour: 'Sample', samplefive: 'Sample', samplesix: 'Sample' },
        { sampleone: 'Sample', sampletwo: 'Sample', samplethree: 'Sample', samplefour: 'Sample', samplefive: 'Sample', samplesix: 'Sample' },
        { sampleone: 'Sample', sampletwo: 'Sample', samplethree: 'Sample', samplefour: 'Sample', samplefive: 'Sample', samplesix: 'Sample' },
        { sampleone: 'Sample', sampletwo: 'Sample', samplethree: 'Sample', samplefour: 'Sample', samplefive: 'Sample', samplesix: 'Sample' },
        { sampleone: 'Sample', sampletwo: 'Sample', samplethree: 'Sample', samplefour: 'Sample', samplefive: 'Sample', samplesix: 'Sample' },
        { sampleone: 'Sample', sampletwo: 'Sample', samplethree: 'Sample', samplefour: 'Sample', samplefive: 'Sample', samplesix: 'Sample' },
    ];
  constructor() { }

  ngOnInit(): void {
    this.viModal.show();
  }
  viewReceipt() {
    this.receiptModal.show();
  }

  closeReceipt() {
    this.receiptModal.hide();
  }

  viewSp() {
    this.spModal.show();
  }

  closeSp() {
    this.spModal.hide();
  }

  viewReq() {
    this.reqModal.show();
  }

  closeReq() {
    this.reqModal.hide();
  }


  viewVi() {
    this.viModal.show();
  }

  closeVi() {
    this.viModal.hide();
  }

   printDiv(divPrint) {
    var printContents = document.getElementById(divPrint).innerHTML;
    var originalContents = document.body.innerHTML;

    document.body.innerHTML = printContents;

    window.print();

    document.body.innerHTML = originalContents;

    // var originalContents = '<html><head><title>Print page</title></head><body>' + printContents + '</body>';

    // var w = window.open();  
    // w.document.write(originalContents);
    // w.print();
}
}
