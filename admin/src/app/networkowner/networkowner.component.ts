import { Component, QueryList, ViewChildren } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { NgbdSortableHeader, SortEvent } from '../shared/directives/soratable.directive';
import { HttpClient } from '@angular/common/http';
import { NetworkOwnerService } from '../components/tables/table-services/networkowner.service';
import { NetworkOwner } from '../components/tables/table-modal/networkowner.modal';

@Component({
  selector: 'app-networkowner',
  templateUrl: './networkowner.component.html',
  styleUrls: ['./networkowner.component.scss']
})
export class NetworkOwnerComponent {
    @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader>;

    constructor(private http: HttpClient, public service: NetworkOwnerService) {
    }

    ngOnInit(): void {
      this.refreshData();
    }

    refreshData() {
      this.http.get<any>('/api/networkowner').subscribe(data => {
        this.service.setNetworkOwners(data as NetworkOwner[]);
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
