import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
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
  // Colunas exibidas na tabela
  displayedColumns: string[] = ['id', 'name', 'email', 'phone', 'created_at', 'actions'];

  // Lista completa de usuários obtida do backend
  allUsers: User[] = [];

  // Lista filtrada com base em busca ou datas
  filteredUsers: User[] = [];

  // DataSource da tabela Angular Material
  dataSource = new MatTableDataSource<User>();

  // Estado de carregamento
  loading = false;

  // Termo de busca e filtros de data
  searchTerm = '';
  startDate: string = '';
  endDate: string = '';

  // Referências ao paginator e sort da tabela
  @ViewChild('paginator') paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private userService: UserService, // Serviço que faz requisições ao backend
    private dialog: MatDialog,        // Serviço para abrir modais
    private snackBar: MatSnackBar     // Serviço para mostrar mensagens rápidas
  ) {}

  ngOnInit(): void {
    this.loadUsers(); // Carrega os usuários quando o componente é inicializado
  }

  ngAfterViewInit(): void {
    // Conecta o paginator e o sort do Angular Material à tabela
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  // Carrega os usuários do backend
  loadUsers(): void {
    this.loading = true;
    this.userService.getUsers().subscribe({
      next: (users) => {
        this.allUsers = users;            // Salva a lista completa
        this.filteredUsers = [...users];   // Inicializa lista filtrada
        this.dataSource.data = [...users]; // Atualiza tabela

        this.loading = false;

        // Garantir que paginator e sort estão conectados (após renderizar)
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

  // Aplica filtro de busca por nome, email ou telefone
  applyFilter(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.applyFilterLogic();
  }

  // Aplica filtro por datas
  applyDateFilter(): void {
    this.applyFilterLogic();
  }

  // Lógica combinada de filtro (busca + datas)
  applyFilterLogic(): void {
    const filteredData = this.allUsers.filter(user => {
      const searchTerm = this.searchTerm.toLowerCase();
      const matchesSearch =
        user.name.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm) ||
        (user.phone && user.phone.includes(searchTerm));

      const userDate = new Date(user.created_at!);
      const start = this.startDate ? new Date(this.startDate + 'T00:00:00') : null;
      const end = this.endDate ? new Date(this.endDate + 'T23:59:59') : null;

      let matchesDate = true;
      if (start) matchesDate = matchesDate && userDate >= start;
      if (end) matchesDate = matchesDate && userDate <= end;

      return matchesSearch && matchesDate;
    });

    this.filteredUsers = filteredData;
    this.dataSource.data = filteredData;

    // Atualiza paginator e sort após filtragem
    if (this.paginator) {
      this.dataSource.paginator = this.paginator;
      this.dataSource.paginator.firstPage();
    }
    if (this.sort) {
      this.dataSource.sort = this.sort;
    }
  }

  // Abre o formulário de usuário (novo ou edição)
  openUserForm(user?: User): void {
    const dialogRef = this.dialog.open(UserForm, { 
      width: '500px', 
      data: user || null 
    });
    dialogRef.afterClosed().subscribe(result => { 
      if (result) this.loadUsers(); // Recarrega lista se houver alteração
    });
  }

  // Abre diálogo de confirmação e exclui usuário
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

  // Formata data para pt-BR
  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('pt-BR');
  }
}
