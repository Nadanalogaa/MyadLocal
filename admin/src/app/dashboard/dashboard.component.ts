import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
    numCustomers:number = 0;
    numAgencies:number = 0;
    numNetworkOwners:number = 0;
    numScreens:number = 0;
    
    constructor(private http: HttpClient) {
    }

    ngOnInit(): void {
        let light: any = document.querySelector('.color-primary-light')
    }

    ngAfterViewInit() {
        this.http.get<any>('/api/getAdminDashboardData').subscribe(data => {
            this.numCustomers = data.numCustomers;
            this.numAgencies = data.numAgencies;
            this.numNetworkOwners = data.numNetworkOwners;
            this.numScreens = data.numScreens;
        });
    }
}
