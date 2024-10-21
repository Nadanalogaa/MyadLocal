import { Component } from '@angular/core';

interface Marker {
  position: google.maps.LatLngLiteral;
  screenId: string;
  networkOwner: string;
}

@Component({
  selector: 'app-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss']
})
export class MapComponent {
  center: google.maps.LatLngLiteral = { lat: 55.3781, lng: -3.4360 };
  zoom = 5;

  markers: Marker[] = [
    { position: { lat: 51.5074, lng: -0.1278 }, screenId: 'Screen 1', networkOwner: this.getRandomNetworkOwner() },
    { position: { lat: 52.4862, lng: -1.8904 }, screenId: 'Screen 2', networkOwner: this.getRandomNetworkOwner() },
    { position: { lat: 53.4808, lng: -2.2426 }, screenId: 'Screen 3', networkOwner: this.getRandomNetworkOwner() },
    { position: { lat: 55.9533, lng: -3.1883 }, screenId: 'Screen 4', networkOwner: this.getRandomNetworkOwner() },
    { position: { lat: 54.9784, lng: -1.6174 }, screenId: 'Screen 5', networkOwner: this.getRandomNetworkOwner() },
    { position: { lat: 50.8225, lng: -0.1372 }, screenId: 'Screen 6', networkOwner: this.getRandomNetworkOwner() },
    { position: { lat: 51.4545, lng: -2.5879 }, screenId: 'Screen 7', networkOwner: this.getRandomNetworkOwner() },
    { position: { lat: 51.6032, lng: -0.2066 }, screenId: 'Screen 8', networkOwner: this.getRandomNetworkOwner() },
    { position: { lat: 53.4084, lng: -2.9916 }, screenId: 'Screen 9', networkOwner: this.getRandomNetworkOwner() },
    { position: { lat: 51.7520, lng: -1.2577 }, screenId: 'Screen 10', networkOwner: this.getRandomNetworkOwner() }
  ];

  tooltipVisible = false;
  tooltipPosition = { x: 0, y: 0 };
  tooltipData: Marker = { position: { lat: 0, lng: 0 }, screenId: '', networkOwner: '' };

  private getRandomNetworkOwner(): string {
    const owners = ['Owner 1', 'Owner 2', 'Owner 3'];
    return owners[Math.floor(Math.random() * owners.length)];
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
