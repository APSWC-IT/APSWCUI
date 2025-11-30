import { Component, OnInit, ViewChild } from '@angular/core';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { ModalDirective } from 'ngx-bootstrap/modal';

import { Router } from '@angular/router';
//import * as jsPDF from 'jspdf'; 
import 'jspdf-autotable';

@Component({
    selector: 'app-websitepolicies',
    templateUrl: './websitepolicies.component.html',
    styleUrls: ['./websitepolicies.component.css']
})
export class websitepoliciesComponent implements OnInit {

    @ViewChild('ArchivedList') public ArchivedList: ModalDirective;
    ismodal: boolean = false;
    tenderlist: any = [];
    tendersarchivelist: any = [];
    constructor(private router: Router, private service: CommonServices) { }


    ngOnInit(): void {

    }

    // activateTab(tabId: string) {
    //     const tab = document.querySelector(tabId);
    //     if (tab) {
    //         tab.classList.add('active');
    //     }
    // }
    setActiveTab(tabId: string) {
        this.activeTab = tabId;
    }

    activeTab: string = 'CopyrightPolicy-v'; // Default to the first tab


}