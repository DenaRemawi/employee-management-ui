import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Employee {
  employeeId?: string;
  name: string;
  email: string;
  mobileNumber: string;
  homeAddress: string;
}

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private baseUrl = 'https://localhost:44305/api/employees';

  constructor(private http: HttpClient) { }

  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.baseUrl}/GetEmployees`);
  }

  addEmployee(employee: Omit<Employee, 'employeeId'>): Observable<Employee> {
    return this.http.post<Employee>(`${this.baseUrl}/AddEmployee`, employee);
  }

  updateEmployee(employee: Employee): Observable<any> {
    return this.http.put(`${this.baseUrl}/UpdateEmployee/${employee.employeeId}`, employee);
  }

  deleteEmployee(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/DeleteEmployee/${id}`);
  }
}
