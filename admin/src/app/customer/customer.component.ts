import { Component, QueryList, TemplateRef, ViewChild, ViewChildren } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { NgbdSortableHeader, SortEvent } from '../shared/directives/soratable.directive';
import { HttpClient } from '@angular/common/http';
import { Customer } from '../components/tables/table-modal/customer.modal';
import { CustomerService } from '../components/tables/table-services/customers.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UtilService } from '../util.service';

@Component({
  selector: 'app-customer',
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.scss']
})
export class CustomerComponent {
    @ViewChild('messageModal') 
	  private messageModal!: TemplateRef<any>;
    @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader>;
    
    customers:Customer[] = [];

    firstName: string = "";
    lastName: string = "";
    email: string = "";
    phone: string = "";
    company: string = "";
    address: string = "";

    currentId: number = 0;
    messageHeader:string = "";
	message:string = "";

    isError:boolean = false;
	errorMessage:string = "";

    constructor(private http: HttpClient, public service: CustomerService, 
                private utilService: UtilService, private modalService: NgbModal) {
    }

    ngOnInit(): void {
        this.clearFields();
        this.refreshData();
    }

    clearFields() {
        this.firstName= "";
        this.lastName = "";
        this.email = "";
        this.phone = "";
        this.company = "";
        this.address = "";
        this.customers = [];

        this.isError = false;
        this.errorMessage = "";
    }

    refreshData() {
        this.http.get<any>('/api/customer').subscribe(data => {
            this.customers = data as Customer[];
            this.service.setCustomers(this.customers);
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

    isValid(firstName:string, lastName:string, email:string, phone:string, company:string, address:string): boolean {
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

        if(this.phone == "") {
			this.isError = true;
			this.errorMessage = "Phone is Empty";
			return false;
		}
        if(this.company == "") {
			this.isError = true;
			this.errorMessage = "Company Name is Empty";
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
        if(!this.isValid(this.firstName, this.lastName, this.email, this.phone, this.company, this.address)) {
            return;
        }
        var formData = new FormData();
        
        formData.append("firstName", this.firstName);
        formData.append("lastName", this.lastName);
        formData.append("email", this.email);
        formData.append("phone", this.phone);
        formData.append("company", this.company);
        formData.append("address", this.address);
        
        this.http.post<any>('/api/addcustomer', formData).subscribe(data => {
            this.messageHeader = "Add Customer";
            this.message = "Customer has been added succesfully.";
            this.refreshData();
            this.openCenter(this.messageModal);
        });
        modal.dismiss();
    }

    findById(id: number) {
        for(var i = 0; i < this.customers.length; i++) {
            if(this.customers[i].id == id)
              return this.customers[i];
        }
        
        return null;
    }
    onEdit(id:any) {
        var obj = this.findById(id);
        if(obj == null) {
          return;
        }

        var customer:Customer = obj;

        this.currentId = customer.id;
        this.firstName = customer.firstName;
        this.lastName = customer.lastName;
        this.email = customer.email;
        this.phone = customer.phone;
        this.company = customer.company;
        this.address = customer.address;
    }

    onSave(modal:any) {
        if(!this.isValid(this.firstName, this.lastName, this.email, this.phone, this.company, this.address)) {
            return;
        }

		var formData = new FormData();
		formData.append("id", String(this.currentId));
		formData.append("firstName", this.firstName);
        formData.append("lastName", this.lastName);
        formData.append("email", this.email);
        formData.append("phone", this.phone);
        formData.append("company", this.company);
        formData.append("address", this.address);
		this.http.post<any>('/api/updatecustomer', formData).subscribe(data => {
			this.messageHeader = "Update Customer";
			this.message = "Customer has been updated succesfully.";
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
        this.http.get<any>('/api/deletecustomer?id=' + this.currentId).subscribe(data => {
				    this.refreshData();
				    this.messageHeader = "Delete Customer";
				    this.message = "Deleted successfully";
				    this.openCenter(this.messageModal);
			  });
    }
}
