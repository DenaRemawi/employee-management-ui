import { Component, OnInit } from '@angular/core';
import { EmployeeService, Employee } from './services/employee.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  employees: Employee[] = [];

  showModal = false;
  isEditMode = false;
  selectedEmployee: Employee = this.emptyEmployee();

  constructor(private employeeService: EmployeeService) { }

  ngOnInit() {
    this.loadEmployees();
  }

  emptyEmployee(): Employee {
    return {
      employeeId: '',
      name: '',
      email: '',
      mobileNumber: '',
      homeAddress: ''
    };
  }

  loadEmployees() {
    this.employeeService.getEmployees().subscribe({
      next: data => this.employees = data,
      error: err => console.error(err)
    });
  }

  openAddModal() {
    this.isEditMode = false;
    this.selectedEmployee = this.emptyEmployee();
    this.showModal = true;
    console.log("%cAdd Employee Modal opened", "color: green; font-weight: bold;");
  }

  openEditModal(employee: Employee) {
    this.isEditMode = true;
    this.selectedEmployee = { ...employee };
    this.showModal = true;
    console.log("%cEdit Employee Modal opened", "color: blue; font-weight: bold;");
  }

  closeModal() {
    this.showModal = false;
  }

  saveEmployee() {
    if (this.isEditMode) {
      // Update
      this.employeeService.updateEmployee(this.selectedEmployee).subscribe({
        next: data => {
          console.log("Employee updated:", data);
          this.loadEmployees();
          this.closeModal();
        },
        error: err => console.error(err)
      });
    } else {
      // Add
      const { employeeId, ...newEmployee } = this.selectedEmployee;
      this.employeeService.addEmployee(newEmployee).subscribe({
        next: data => {
          console.log("Employee added:", data);
          this.loadEmployees();
          this.closeModal();
        },
        error: err => console.error(err)
      });
    }
  }

  deleteEmployee(id: string) {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(id).subscribe({
        next: () => {
          console.log('Deleted successfully');
          this.loadEmployees();
        },
        error: err => console.error(err)
      });
    }
  }
}
