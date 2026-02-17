import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { SideBarComponent } from 'src/app/shared/ui/side-bar/side-bar.component';
import { MatSort } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { NavBarComponent } from 'src/app/shared/ui/nav-bar/nav-bar.component';
import { MatDialog } from '@angular/material/dialog';
import { ViewProjectComponent } from 'src/app/projects/view-project/view-project.component';
import { MatDialogModule } from '@angular/material/dialog';
import { UpdateProjectComponent } from 'src/app/projects/update-project/update-project.component';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule,MatButtonModule,MatIconModule,RouterModule,SideBarComponent,MatTableModule,MatPaginatorModule,NavBarComponent,MatDialogModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})


export class AdminComponent implements OnInit {
  displayedColumns: string[] = [
    'projectName',
    'createdDate',
    'manager',
    'members',
    'actions'
  ];


    constructor(private dialog: MatDialog) {}
  dataSource = new MatTableDataSource<Project>();

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    this.loadProjects();
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  loadProjects() {
    const projects = JSON.parse(localStorage.getItem('projects') || '[]');
    this.dataSource.data = projects;
  }

  // editProject(project: Project) {
  //   console.log('Edit project:', project);
  // }

  deleteProject(project: Project) {
    const updatedProjects = this.dataSource.data.filter(
      p => p.projectName !== project.projectName
    );

    localStorage.setItem('projects', JSON.stringify(updatedProjects));
    this.dataSource.data = updatedProjects;
  }



  viewProject(project: any): void {
    this.dialog.open(ViewProjectComponent, {
      width: '800px',
      data: project
    });
  }

  editProject(project: Project): void {

  const dialogRef = this.dialog.open(UpdateProjectComponent, {
    width: '800px',
    data: { ...project }   // send copy to dialog
  });

  dialogRef.afterClosed().subscribe((updatedProject: Project) => {

    if (updatedProject) {

      const projects = this.dataSource.data.map(p =>
        p.projectName === updatedProject.projectName
          ? updatedProject
          : p
      );

      // Update localStorage
      localStorage.setItem('projects', JSON.stringify(projects));

      // Refresh table
      this.dataSource.data = projects;
    }

  });
  }

}
export interface Project {
  projectName: string;
  createdDate: string;
  manager: string;
  members: string[];
}