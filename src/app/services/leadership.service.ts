import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DashboardData, SearchResult, Vendor, Employee } from '../models';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LeadershipService {
  private readonly baseUrl = `${environment.apiUrl}/api/Leadership`;

  constructor(private http: HttpClient) {}

  getDashboardData(): Observable<DashboardData> {
    return this.http.get<DashboardData>(`${this.baseUrl}/dashboard`);
  }

  search(type: string, query: string): Observable<SearchResult[]> {
    let params = new HttpParams();
    if (type) params = params.set('type', type);
    if (query) params = params.set('query', query);
    
    return this.http.get<SearchResult[]>(`${this.baseUrl}/search`, { params });
  }

  getVendor(id: number): Observable<Vendor> {
    return this.http.get<Vendor>(`${this.baseUrl}/vendors/${id}`);
  }

  getEmployee(vendorId: number, employeeId: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.baseUrl}/vendors/${vendorId}/employees/${employeeId}`);
  }
}
