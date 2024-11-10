import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Marker {
  position: { lat: number; lng: number };
  screenId: string;
  networkOwner: string;
}

interface ApiResponse {
  ID: number;
  screenlocation: string;
  storename: string;
  ADDRESS: string;
  COUNTRY: string;
  latidude: string;
  longitude: string;
  postCode: string;
}

@Injectable({
  providedIn: 'root'
})
export class MarkerService {
  private apiUrl = '/api/screen'; 

  constructor(private http: HttpClient) {}

  getMarkers(): Observable<Marker[]> {
    return this.http.get<ApiResponse[]>(this.apiUrl).pipe(
      map(results => results.map(result => ({
        position: {
          lat: parseFloat(result.latidude), 
          lng: parseFloat(result.longitude)  
        },
        screenId: result.screenlocation,
        networkOwner: result.storename
      })))
    );
  }

  getMarkersByPostcode(postcode: string): Observable<Marker | null> {
    return this.http.get<ApiResponse[]>(`${this.apiUrl}?postcode=${postcode}`).pipe(
      map(results => {
        const matchedMarker = results.find(result => result.postCode === postcode);
        
        if (!matchedMarker) {
          return null; 
        } else {
          return {
            position: {
              lat: parseFloat(matchedMarker.latidude),  
              lng: parseFloat(matchedMarker.longitude)
            },
            screenId: matchedMarker.screenlocation,
            networkOwner: matchedMarker.storename
          };
        }
      })
    );
  }
}  
