import { Component, QueryList, TemplateRef, ViewChild, ViewChildren } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { NgbdSortableHeader, SortEvent } from '../shared/directives/soratable.directive';
import { HttpClient } from '@angular/common/http';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Agency } from '../components/tables/table-modal/agency.modal';
import { AgencyService } from '../components/tables/table-services/agency.service';
import { UtilService } from '../util.service';

@Component({
  selector: 'app-agency',
  templateUrl: './agency.component.html',
  styleUrls: ['./agency.component.scss']
})
export class AgencyComponent {
    [x: string]: any;
    @ViewChild('messageModal') 
	  private messageModal!: TemplateRef<any>;
    @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader>;
    
    agencies:Agency[] = [];

    firstName: string = "";
    lastName: string = "";
    companyType: string = "";
    companyName : string = "";
    regNumber: string = "";
    vatNumber: string =""; 
    email: string = "";
    landline: string = "";
    mobile: string = "";
    address: string = "";
    password: string ="";

    currentId: number = 0;
    messageHeader:string = "";
	  message:string = "";

    isError:boolean = false;
	  errorMessage:string = "";
    

    constructor(private http: HttpClient, public service: AgencyService, private utilService: UtilService,
                 private modalService: NgbModal) {
    }

    ngOnInit(): void {
        this.clearFields();
        this.refreshData();
    }

    clearFields() {
        this.firstName= "";
        this.lastName = "";
        this.companyType = "";
        this.companyName = "";
        this.regNumber = "";
        this.vatNumber = "";
        this.email = "";
        this.landline = "";
        this.mobile = "";
        this.address = "";
        this.password = "";
        this.agencies = [];

        this.isError = false;
        this.errorMessage = "";
    }

    refreshData() {
        this.http.get<any>('/api/agency').subscribe(data => {
            this.agencies = data as Agency[];
            this.service.setAgencies(this.agencies);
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

    isValid(firstName:string, lastName:string, companyType:string, companyName:string, regNumber:string, vatNumber:string, email:string, landline:string, mobile:string, address:string): boolean {
        this.isError = false;
        this.errorMessage = "";
        if(this.firstName == "") {
          this.isError = true;
          this.errorMessage = "First Name is Empty";
          return false;
        }
        if(this.lastName == "") {
          this.isError = true;
          this.errorMessage = "Last Name is Empty";
          return false;
        }
        if(this.companyType == "") {
			this.isError = true;
			this.errorMessage = "Company Type is Empty";
			return false;
		}
        if(this.companyName == "") {
			this.isError = true;
			this.errorMessage = "Company Name is Empty";
			return false;
		}
        if(this.regNumber == "") {
			this.isError = true;
			this.errorMessage = "Registration Number is Empty";
			return false;
		}
        if(this.vatNumber == "") {
			this.isError = true;
			this.errorMessage = "VAT Number is Empty";
			return false;
		}
        if(this.email == "") {
          this.isError = true;
          this.errorMessage = "Email is Empty";
          return false;
        }
        if(!this.utilService.validateEmail(this.email)) {
            this.isError = true;
			this.errorMessage = "Invalid Email Id";
			return false;
        }

        if(this.landline== "") {
          this.isError = true;
          this.errorMessage = "Landline Number is Empty";
          return false;
        }
        if(this.mobile == "") {
          this.isError = true;
          this.errorMessage = "Mobile Number is Empty";
          return false;
        }
        if(this.address == "") {
          this.isError = true;
          this.errorMessage = "Address is Empty";
          return false;
        }

        return true;
    }

    onCreate(modal: any) {
        if(!this.isValid(this.firstName, this.lastName, this.companyType, this.companyName, this.regNumber, this.vatNumber, this.email, this.landline, this.mobile, this.address)) {
            return;
        }
        var formData = new FormData();
        
        formData.append("firstName", this.firstName);
        formData.append("lastName", this.lastName);
        formData.append("companyType", this.companyType);
        formData.append("companyName", this.companyName);
        formData.append("regNumber", this.regNumber);
        formData.append("vatNumber", this.vatNumber);
        formData.append("email", this.email);
        formData.append("landline", this.landline);
        formData.append("mobile", this.mobile);
        formData.append("address", this.address);
        
        this.http.post<any>('/api/addagency', formData).subscribe(data => {
            this.messageHeader = "Add Agency";
            this.message = "Agency has been added succesfully.";
            this.refreshData();
            this.openCenter(this.messageModal);
        });
        modal.dismiss();
    }

    findById(id: number) {
        for(var i = 0; i < this.agencies.length; i++) {
            if(this.agencies[i].id == id)
              return this.agencies[i];
        }
      
        return null;
    }

    onEdit(id:any) {
      var obj = this.findById(id);
      if(obj == null) {
        return;
      }

      var agency:Agency = obj;

        this.currentId = agency.id;
        this.firstName = agency.firstName;
        this.lastName = agency.lastName;
        this.companyType = agency.companyType;
        this.companyName= agency.companyName;
        this.regNumber = agency.regNumber;
        this.vatNumber = agency.vatNumber;
        this.email = agency.email;
        this.landline = agency.landline;
        this.mobile = agency.mobile;
        this.address = agency.address;
    }

    onSave(modal:any) {
        if(!this.isValid(this.firstName, this.lastName, this.companyType, this.companyName, this.regNumber, this.vatNumber, this.email, this.landline, this.mobile, this.address)) {
            return;
        }

        var formData = new FormData();
        formData.append("id", String(this.currentId));
        formData.append("firstName", this.firstName);
        formData.append("lastName", this.lastName);
        formData.append("companyType", this.companyType);
        formData.append("companyName", this.companyName);
        formData.append("regNumber", this.regNumber);
        formData.append("vatNumber", this.vatNumber);
        formData.append("email", this.email);
        formData.append("landline", this.landline);
        formData.append("mobile", this.mobile);
        formData.append("address", this.address);
        this.http.post<any>('/api/updateagency', formData).subscribe(data => {
            this.messageHeader = "Update Agency";
            this.message = "Agency has been updated succesfully.";
            this.refreshData();
            this.openCenter(this.messageModal);
        });
        modal.dismiss();
    }

    onDelete(id: any) {
        this.currentId = id;
        console.log(this.currentId);
    }

    onConfirmYes() {
        this.http.get<any>('/api/deleteagency?id=' + this.currentId).subscribe(data => {
				    this.refreshData();
				    this.messageHeader = "Delete Agency";
				    this.message = "Deleted successfully";
				    this.openCenter(this.messageModal);
			  });
    }
}
