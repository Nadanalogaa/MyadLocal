import { Component, QueryList, TemplateRef, ViewChild, ViewChildren } from '@angular/core';
import { NgbdSortableHeader, SortEvent } from '../shared/directives/soratable.directive';
import { Registration } from '../components/tables/table-modal/registration.modal';
import { HttpClient } from '@angular/common/http';
import { RegistrationService } from '../components/tables/table-services/registration.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.scss']
})
export class RegistrationComponent {
  @ViewChild('messageModal') 
  private messageModal!: TemplateRef<any>;
  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader>;

  registrations:Registration[] = [];

  firstName: string = "";
  lastName: string = "";
  userType: string = "";
  companyType: string = "";
  companyName: string = "";
  regNumber: string = "";
  vatNumber: string = "";
  email: string = "";
  landline: string = "";
  mobile: string = "";
  address: string = "";

  currentId: number = 0;
  messageHeader:string = "";
  message:string = "";

  // isError:boolean = false;
  // errorMessage:string = "";

  constructor(private http: HttpClient, public service: RegistrationService, 
               private modalService: NgbModal) {
  }

  ngOnInit(): void {
    this.refreshData();
}

refreshData() {
  this.http.get<any>('/api/registration').subscribe(data => {
      this.registrations = data as Registration[];
      this.service.setregistrations(this.registrations);
  });
}


onSort({column, direction}: SortEvent | any) {
  this.headers.forEach(header => {
      if(header.sortable !== column) {
          header.direction = '';
      }
  });

  this.service.sortColumn = column;
  this.service.sortDirection = direction;
}

open(content: any) {
  this.modalService.open(content, {
      backdrop: 'static',
      windowClass: 'modalCusSty',
  });
}

openCenter(content: TemplateRef<any>) {
  this.modalService.open(content, { centered: true, backdrop: 'static', windowClass: 'modalCusSty' });
}

       findById(id: number) {
  for(var i = 0; i < this.registrations.length; i++) {
      if(this.registrations[i].id == id)
        return this.registrations[i];
  }
  
  return null;
}

onApproval()
{

}

}