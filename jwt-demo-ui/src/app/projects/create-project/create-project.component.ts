import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { NavBarComponent } from 'src/app/shared/ui/nav-bar/nav-bar.component';

@Component({
  selector: 'app-create-project',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,MatFormFieldModule,MatInputModule,MatDatepickerModule,MatNativeDateModule,MatSelectModule,NavBarComponent],
  templateUrl: './create-project.component.html',
  styleUrls: ['./create-project.component.css']
})
export class CreateProjectComponent {

    projectForm!: FormGroup;

  managers: string[] = ['John Doe', 'Jane Smith', 'Robert Brown'];
  members: string[] = ['Alice', 'Bob', 'Charlie', 'David', 'Emma'];

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.projectForm = this.fb.group({
      projectName: ['', Validators.required],
      createdDate: ['', Validators.required],
      manager: ['', Validators.required],
      members: [[], Validators.required]
    });
  }

  onSubmit() {
    if (this.projectForm.valid) {

      const newProject = this.projectForm.value;

      // Save to localStorage (for demo)
      const existingProjects = JSON.parse(localStorage.getItem('projects') || '[]');
      existingProjects.push(newProject);
      localStorage.setItem('projects', JSON.stringify(existingProjects));

      alert('Project Created Successfully!');
      this.router.navigate(['/admin']);
    }
  }

  goBack() {
    this.router.navigate(['/admin']);
  }

}
