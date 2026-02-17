import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { SelectionModel } from '@angular/cdk/collections';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { SideBarComponent } from "src/app/shared/ui/side-bar/side-bar.component";
import { NavBarComponent } from 'src/app/shared/ui/nav-bar/nav-bar.component';

export interface TableRow {
  nurseId: string;
  name: string;
  contact: string;
  email: string;
}

@Component({
  selector: 'app-member',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatCheckboxModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatCardModule,
    SideBarComponent,
    MatIconModule,
    MatIconModule,
    NavBarComponent
],
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.css']
})
export class MemberComponent {
 displayedColumns: string[] = ['id', 'name', 'projectName', 'managerName', 'actions'];

  dataSource = new MatTableDataSource<Member>([
    { id: 1, name: 'John Smith', projectName: 'Project Alpha', managerName: 'Alice Johnson' },
    { id: 2, name: 'Jane Doe', projectName: 'Project Beta', managerName: 'Bob Williams' },
    { id: 3, name: 'Matt Hardy', projectName: 'Project Gamma', managerName: 'Charlie Brown' },
    { id: 4, name: 'Brock Lesner', projectName: 'Project Delta', managerName: 'Diana Prince' },
  ]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  editMember(member: Member) {
    console.log('Editing member:', member);
    // Add your edit logic here
  }

  deleteMember(id: number) {
    console.log('Deleting member with id:', id);
    // Add your delete logic here
  }
}

export interface Member {
  id: number;
  name: string;
  projectName: string;
  managerName: string;
}
