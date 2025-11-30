import { Component, OnInit } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';

@Component({
  // selector: 'app-delete-buttnrender',
  // templateUrl: './delete-buttnrender.component.html',
  // styleUrls: ['./delete-buttnrender.component.css']
  selector: 'edit-button-renderer',
  template: `
  <button type="button" class="btn btn-success btn-sm " (click)="DeleteClick($event)">Delete</button>
  `
})
export class DeleteButtnrenderComponent implements ICellRendererAngularComp {

  params;
  label: string;

  agInit(params): void {
    this.params = params;
    this.label = this.params.label || null;
  }

  refresh(params?: any): boolean {
    return true;
  }

  editClick($event) {
    if (this.params.editClick instanceof Function) {
      // put anything into params u want pass into parents component
      const params = {
        event: $event,
        rowData: this.params.node.data
        // ...something
      }
      this.params.editClick(params);

    }
  }

  viewClick($event) {
    if (this.params.viewClick instanceof Function) {
      // put anything into params u want pass into parents component
      const params = {
        event: $event,
        rowData: this.params.node.data
        // ...something
      }
      this.params.viewClick(params);

    }
  }

  DeleteClick($event) {
    if (this.params.DeleteClick instanceof Function) {
      // put anything into params u want pass into parents component
      const params = {
        event: $event,
        rowData: this.params.node.data
        // ...something
      }
      this.params.DeleteClick(params);

    }
  }

}
