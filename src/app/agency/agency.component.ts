import { Component, QueryList, ViewChildren } from '@angular/core';
import { NgbdSortableHeader, SortEvent } from '../shared/directives/soratable.directive';
import { AgencyService } from '../components/tables/table-services/agency.service';
import { HttpClient } from '@angular/common/http';
import { Agency } from '../components/tables/table-modal/agency.modal';

@Component({
  selector: 'app-agency',
  templateUrl: './agency.component.html',
  styleUrls: ['./agency.component.scss']
})
export class AgencyComponent {
    @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader>;

    constructor(private http: HttpClient, public service: AgencyService) {
    }

    ngOnInit(): void {
      this.refreshData();
    }

    refreshData() {
      this.http.get<any>('/api/agency').subscribe(data => {
        this.service.setAgencies(data as Agency[]);
      });
    }

    onSort({column, direction}: SortEvent | any) {
      // resetting other headers
      this.headers.forEach(header => {
        if (header.sortable !== column) {
          header.direction = '';
        }
      });
  
      this.service.sortColumn = column;
      this.service.sortDirection = direction;
    }
    
}
