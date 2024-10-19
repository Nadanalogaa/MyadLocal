import { Component, QueryList, TemplateRef, ViewChild, ViewChildren } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { NgbdSortableHeader, SortEvent } from '../shared/directives/soratable.directive';
import { HttpClient } from '@angular/common/http';
import { Screen } from '../components/tables/table-modal/screen.modal';
import { ScreenService } from '../components/tables/table-services/screen.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-screen',
  templateUrl: './screen.component.html',
  styleUrls: ['./screen.component.scss']
})
export class ScreenComponent {
  @ViewChild('messageModal') 
	  private messageModal!: TemplateRef<any>;
    @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader>;
    
    screens:Screen[] = [];

    screentype: string = "";
    storename: string = "";
    screenlocation: string = "";
    address: string = "";
    country: string = "";
    address1: string = "";

    currentId: number = 0;
    messageHeader:string = "";
	message:string = "";

    isError:boolean = false;
	errorMessage:string = "";

    constructor(private http: HttpClient, public service: ScreenService, 
                 private modalService: NgbModal) {
    }

    ngOnInit(): void {
        this.clearFields();
        this.refreshData();
    }

    clearFields() {
        this.storename= "";
        this.screenlocation = "";
        this.screentype = "";
        this.country = "";
        this.address1 = "";
        this.address = "";
        this.screens = [];

        this.isError = false;
        this.errorMessage = "";
    }

    refreshData() {
        this.http.get<any>('/api/screen').subscribe(data => {
            this.screens = data as Screen[];
            this.service.setCustomers(this.screens);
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

    isValid(storename:string, screentype:string, screenlocation:string, address1:string, country:string, address:string): boolean {
        this.isError = false;
		this.errorMessage = "";
		if(this.storename == "") {
			this.isError = true;
			this.errorMessage = "First Name is Empty";
			return false;
		}
        if(this.screentype == "") {
			this.isError = true;
			this.errorMessage = "Last Name is Empty";
			return false;
		}
        if(this.screenlocation == "") {
			this.isError = true;
			this.errorMessage = "Email is Empty";
			return false;
		}

        //if(!this.utilService.validateEmail(this.email)) {
            //this.isError = true;
			//this.errorMessage = "Invalid Email Id";
			//return false;
        //}

        if(this.address == "") {
			this.isError = true;
			this.errorMessage = "Phone is Empty";
			return false;
		}
        if(this.country == "") {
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
        if(!this.isValid(this.storename, this.screenlocation, this.screentype, this.address, this.country, this.address1)) {
            return;
        }
        var formData = new FormData();
        
        formData.append("storename", this.storename);
        formData.append("screenlocation", this.screenlocation);
        formData.append("screentype", this.screentype);
        formData.append("address", this.address);
        formData.append("country", this.country);
        formData.append("address", this.address1);
        
        this.http.post<any>('/api/addscreen', formData).subscribe(data => {
            this.messageHeader = "Add Screen";
            this.message = "Screen has been added succesfully.";
            this.refreshData();
            this.openCenter(this.messageModal);
        });
        modal.dismiss();
    }

    findById(id: number) {
        for(var i = 0; i < this.screens.length; i++) {
            if(this.screens[i].id == id)
              return this.screens[i];
        }
        
        return null;
    }
    onEdit(id:any) {
        var obj = this.findById(id);
        if(obj == null) {
          return;
        }

        var screen:Screen = obj;

        this.currentId = screen.id;
        this.storename = screen.storename;
        this.screentype = screen.screentype;
        this.screenlocation = screen.screenlocation;
        this.address = screen.address;
        this.country = screen.country;
        this.address1 = screen.address;
    }

    onSave(modal:any) {
        if(!this.isValid(this.storename, this.screenlocation, this.screentype, this.address, this.country, this.address1)) {
            return;
        }

		var formData = new FormData();
		formData.append("id", String(this.currentId));
		formData.append("storename", this.storename);
        formData.append("screenlocation", this.screenlocation);
        formData.append("screentype", this.screentype);
        formData.append("address", this.address);
        formData.append("country", this.country);
        formData.append("address", this.address1);
		this.http.post<any>('/api/updatescreen', formData).subscribe(data => {
			this.messageHeader = "Update Screen";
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
        this.http.get<any>('/api/deletescreen?id=' + this.currentId).subscribe(data => {
				    this.refreshData();
				    this.messageHeader = "Delete Customer";
				    this.message = "Deleted successfully";
				    this.openCenter(this.messageModal);
			  });
    }
}
