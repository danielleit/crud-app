// Importações necessárias de módulos e serviços
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { UserService } from '../../services/user.service';  // Serviço que gerencia os dados dos usuários
import { RouterModule } from '@angular/router';
import { User } from '../../models/user.model';  // Modelo de dados do usuário

@Component({
  // Definindo o seletor e os módulos a serem usados nesta página
  selector: 'app-dashboard',
  standalone: true, // A declaração de componente independente para Angular
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, RouterModule],
  templateUrl: './dashboard.html',  // Arquivo de template associado
  styleUrls: ['./dashboard.css']  // Arquivo de estilo associado
})
export class Dashboard implements OnInit {  
  totalUsers: number = 0; // Contador do total de usuários
  recentUsers: User[] = []; // Lista para armazenar os últimos 5 usuários cadastrados

  constructor(private userService: UserService) { }

  // Método chamado ao inicializar o componente
  ngOnInit(): void {
    this.loadUsers(); // Carrega os dados dos usuários quando o componente for iniciado
  }

  // Método que carrega os usuários da API
  loadUsers(): void {
    this.userService.getUsers().subscribe(users => {  // Chama o serviço para pegar os dados dos usuários
      this.totalUsers = users.length;  // Define o total de usuários
      this.recentUsers = users.slice(-5).reverse();  // Pega os últimos 5 usuários e inverte a ordem
    });
  }
}
