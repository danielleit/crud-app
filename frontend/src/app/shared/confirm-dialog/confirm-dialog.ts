import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatDialogModule],
  template: `
    <h2 mat-dialog-title>{{ data.title }}</h2>
    <mat-dialog-content>
      {{ data.message }}
    </mat-dialog-content>
    <mat-dialog-actions>
      <button mat-button (click)="onNoClick()">Cancelar</button>
      <button mat-raised-button color="warn" (click)="onYesClick()">Confirmar</button>
    </mat-dialog-actions>
  `
})
export class ConfirmDialog {
  
  /**
   * Construtor do componente de diálogo de confirmação
   * @param dialogRef - Referência para controlar o diálogo (fechar, etc.)
   * @param data - Dados injetados contendo título e mensagem
   */
  constructor(
    public dialogRef: MatDialogRef<ConfirmDialog>,
    @Inject(MAT_DIALOG_DATA) public data: { title: string; message: string }
  ) {}

  /**
   * Método chamado quando o usuário clica em Cancelar
   * Fecha o diálogo retornando false para indicar que a ação foi cancelada
   */
  onNoClick(): void {
    this.dialogRef.close(false);
  }

  /**
   * Método chamado quando o usuário clica em Confirmar
   * Fecha o diálogo retornando true para indicar que a ação foi confirmada
   */
  onYesClick(): void {
    this.dialogRef.close(true);
  }
}