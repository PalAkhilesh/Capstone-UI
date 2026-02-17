import { Component, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

import { SideBarComponent } from 'src/app/shared/ui/side-bar/side-bar.component';
import { NavBarComponent } from 'src/app/shared/ui/nav-bar/nav-bar.component';

@Component({
  selector: 'app-project-manager',
  standalone: true,
  imports: [CommonModule,
    MatButtonModule,
    MatIconModule,
    MatPaginatorModule,
    MatSortModule,
    SideBarComponent,
    MatTableModule,
    NavBarComponent
  ],
  templateUrl: './project-manager.component.html',
  styleUrls: ['./project-manager.component.css']
})
export class ProjectManagerComponent {
  displayedColumns: string[] = ['id', 'name', 'assignedProject', 'actions'];

  dataSource = new MatTableDataSource<ProjectManager>([
    { id: 1, name: 'Alice Johnson', assignedProject: 'Project Alpha' },
    { id: 2, name: 'Bob Williams', assignedProject: 'Project Beta' },
    { id: 3, name: 'Charlie Brown', assignedProject: 'Project Gamma' },
  ]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  editManager(manager: ProjectManager) {
    console.log('Editing manager:', manager);
  }

  deleteManager(id: number) {
    console.log('Deleting manager with id:', id);
  }
}
export interface ProjectManager {
  id: number;
  name: string;
  assignedProject: string;
}