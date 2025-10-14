import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <!-- Navbar -->
    <mat-toolbar color="primary" class="navbar">
      <div class="navbar-left">
        <mat-icon class="logo-icon">dashboard</mat-icon>
        <span class="app-title">UserHub</span>
      </div>

      <span class="spacer"></span>

      <div class="navbar-links">
        <button mat-button routerLink="/" routerLinkActive="active-link" [routerLinkActiveOptions]="{exact: true}">
          <mat-icon>home</mat-icon>
          Dashboard
        </button>
        <button mat-button routerLink="/users" routerLinkActive="active-link">
          <mat-icon>people</mat-icon>
          Usuários
        </button>
      </div>
    </mat-toolbar>

    <!-- Área principal -->
    <div class="main-container">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    /* === NAVBAR === */
    .navbar {
      position: sticky;
      top: 0;
      z-index: 1000;
      display: flex;
      align-items: center;
      padding: 0 24px;
      height: 64px;
      background-color: #3f51b5; /* Cor base da navbar */
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
    }

    .navbar-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .logo-icon {
      font-size: 28px;
      color: white;
    }

    .app-title {
      font-size: 1.25rem;
      font-weight: 600;
      letter-spacing: 0.5px;
      color: white;
    }

    .spacer {
      flex: 1 1 auto;
    }

    /* === LINKS === */
    .navbar-links {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .navbar-links button {
      color: white;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 6px;
      transition: background-color 0.2s ease, opacity 0.2s ease;
    }

    .navbar-links button:hover {
      background-color: rgba(255, 255, 255, 0.2);
    }

    .active-link {
      background-color: rgba(255, 255, 255, 0.3) !important;
    }

    /* === CONTAINER === */
    .main-container {
      padding: 24px;
      background-color: #f5f6fa;
      min-height: calc(100vh - 64px);
    }

    /* === RESPONSIVO === */
    @media (max-width: 600px) {
      .navbar {
        flex-wrap: wrap;
        padding: 12px;
        height: auto;
      }

      .navbar-links {
        width: 100%;
        justify-content: center;
        padding-top: 10px;
        flex-wrap: wrap;
      }

      .main-container {
        padding: 16px;
      }
    }
  `]
})
export class App { }
