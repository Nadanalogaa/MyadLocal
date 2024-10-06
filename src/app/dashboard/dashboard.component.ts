import { Component, OnInit } from '@angular/core';
//import { budget, statistics2, weeklyVisitors } from './dashboardChartData02';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  constructor() { }

  ngOnInit(): void {
    let light: any = document.querySelector('.color-primary-light')
  }

  //public chartOptions = statistics2;
  //public budget = budget;
  //public weeklyVisitors = weeklyVisitors;
}
