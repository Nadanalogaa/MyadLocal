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
}

@Injectable({
  providedIn: 'root'
})
export class MarkerService {
  private apiUrl = '/api/screen'; 

  constructor(private http: HttpClient) {}

  getMarkers(): Observable<Marker[]> {
    return this.http.get<ApiResponse[]>(this.apiUrl).pipe(
        map(results => {
            return results.map(result => ({
              position: {
                lat: parseFloat(result.latidude), 
                lng: parseFloat(result.longitude)  
              },
                screenId: result.screenlocation,
                networkOwner: result.storename
            }));
        })
    );
}
}