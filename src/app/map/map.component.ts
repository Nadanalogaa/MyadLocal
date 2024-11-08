import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { GoogleMap } from '@angular/google-maps';
import { MarkerService, Marker } from '../shared/services/marker.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss']
})
export class MapComponent implements OnInit {
  center: google.maps.LatLngLiteral = { lat: 55.3781, lng: -3.4360 };  // Default map center
  zoom = 5;
  displayedMarkers: Marker[] = [];
  circle: google.maps.Circle | undefined;
  tooltipVisible = false;
  tooltipPosition = { x: 0, y: 0 };
  tooltipData: Marker = { position: { lat: 0, lng: 0 }, screenId: '', networkOwner: '' };
  rangeInMiles: number = 0;
  campaignName: string = "";
  postcode: string = "";
  postcodeError: boolean = false;
  range: FormGroup;

  constructor(private markerService: MarkerService, private fb: FormBuilder, private cd: ChangeDetectorRef) {
    this.range = this.fb.group({
      start: ['', Validators.required],
      end: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.displayedMarkers = [];  
  }

  onPostcodeSubmit(): void {
    this.postcodeError = false;  
    this.displayedMarkers = [];  
  
    this.markerService.getMarkersByPostcode(this.postcode).subscribe(
      (marker) => {
        if (marker) {
          this.displayedMarkers = [{ ...marker }];
          this.center = marker.position;
          this.zoom = 12;  
        } else {
          this.postcodeError = true;
        }
      },
      (error) => {
        this.postcodeError = true;  
        console.error("Error fetching marker data:", error);
      }
    );
  }
  
  onRangeChange(map: GoogleMap): void {
    if (this.circle) {
      this.circle.setMap(null);
    }

    this.circle = new google.maps.Circle({
      strokeColor: '#FF0000',
      strokeOpacity: 0.8,
      strokeWeight: 2,
      fillColor: '#FF0000',
      fillOpacity: 0.35,
      map: map.googleMap,
      center: this.center,
      radius: this.rangeInMiles * 1609.34  
    });

    this.markerService.getMarkers().subscribe(
      markers => {
        markers.forEach(marker => {
          const distance = this.calculateDistance(this.center.lat, this.center.lng, marker.position.lat, marker.position.lng);
          if (distance <= this.rangeInMiles) {
            this.displayedMarkers.push(marker);  
          }
        });
      }
    );
  }

  private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 3958.8;  
    const dLat = this.degreesToRadians(lat2 - lat1);
    const dLon = this.degreesToRadians(lon2 - lon1);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(this.degreesToRadians(lat1)) * Math.cos(this.degreesToRadians(lat2)) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; 
  }

  private degreesToRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }

  getMarkerTitle(marker: Marker): string {
    return `ID: ${marker.screenId}\nLatitude: ${marker.position.lat}\nLongitude: ${marker.position.lng}\nOwner: ${marker.networkOwner}`;
  }

  showTooltip(marker: Marker, event: MouseEvent) {
    this.tooltipData = marker;
    this.tooltipVisible = true;

    const tooltipX = event.clientX + 20;
    const tooltipY = event.clientY + 20;

    this.tooltipPosition = {
      x: Math.min(tooltipX, window.innerWidth - 200),
      y: Math.min(tooltipY, window.innerHeight - 100)
    };
  }

  hideTooltip() {
    this.tooltipVisible = false;
  }
}
