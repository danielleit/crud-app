import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ViewChild } from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';
import { ConfirmDialog } from '../../shared/confirm-dialog/confirm-dialog';  
import { UserForm } from '../user-form/user-form'; 

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatPaginatorModule,
    MatSortModule
  ],
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.css']
})
export class UserList implements OnInit, AfterViewInit { 
  displayedColumns: string[] = ['id', 'name', 'email', 'phone', 'created_at', 'actions'];
  allUsers: User[] = []; // 👈 nova lista com todos os usuários
  filteredUsers: User[] = [];
  dataSource = new MatTableDataSource<User>();
  loading = false;

  searchTerm = '';
  startDate: string = '';
  endDate: string = '';

  @ViewChild('paginator') paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private userService: UserService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadUsers(): void {
    this.loading = true;
    this.userService.getUsers().subscribe({
      next: (users) => {
        this.allUsers = users;        // 👈 salva lista completa
        this.filteredUsers = [...users]; 
        this.dataSource.data = [...users];

        this.loading = false;

        // garante ligação do paginator e sort
        setTimeout(() => {
          if (this.paginator) this.dataSource.paginator = this.paginator;
          if (this.sort) this.dataSource.sort = this.sort;
        });
      },
      error: (error) => {
        console.error('Erro ao carregar usuários:', error);
        this.snackBar.open('Erro ao carregar usuários', 'Fechar', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  applyFilter(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.applyFilterLogic();
  }

  applyDateFilter(): void {
    this.applyFilterLogic();
  }

  applyFilterLogic(): void {
    const filteredData = this.allUsers.filter(user => { // 👈 usa a lista completa
      const searchTerm = this.searchTerm.toLowerCase();
      const matchesSearch =
        user.name.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm) ||
        (user.phone && user.phone.includes(searchTerm));

      const userDate = new Date(user.created_at!);
      const start = this.startDate ? new Date(this.startDate) : null;
      const end = this.endDate ? new Date(this.endDate) : null;

      let matchesDate = true;
      if (start) matchesDate = matchesDate && userDate >= start;
      if (end) {
        const endOfDay = new Date(end);
        endOfDay.setHours(23, 59, 59, 999);
        matchesDate = matchesDate && userDate <= endOfDay;
      }

      return matchesSearch && matchesDate;
    });

    this.filteredUsers = filteredData;
    this.dataSource.data = filteredData;

    // mantém paginação funcional
    if (this.paginator) {
      this.dataSource.paginator = this.paginator;
      this.dataSource.paginator.firstPage();
    }
    if (this.sort) {
      this.dataSource.sort = this.sort;
    }
  }

  openUserForm(user?: User): void {
    const dialogRef = this.dialog.open(UserForm, { 
      width: '500px', 
      data: user || null 
    });
    dialogRef.afterClosed().subscribe(result => { 
      if (result) this.loadUsers(); 
    });
  }

  deleteUser(user: User): void {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      width: '350px',
      data: { 
        title: 'Confirmar Exclusão', 
        message: `Deseja excluir o usuário ${user.name}?` 
      }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.userService.deleteUser(user.id!).subscribe({
          next: () => {
            this.snackBar.open('Usuário excluído com sucesso!', 'Fechar', { duration: 3000 });
            this.loadUsers();
          },
          error: (error) => {
            console.error(error);
            this.snackBar.open('Erro ao excluir usuário', 'Fechar', { duration: 3000 });
          }
        });
      }
    });
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('pt-BR');
  }
}