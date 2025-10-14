// Importando os módulos necessários para o formulário e funcionalidades
import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  // Definindo o seletor e os módulos a serem utilizados
  selector: 'app-user-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.css']
})
export class UserForm {
  userForm: FormGroup;  // Formulário reativo para manipular os campos
  loading = false;  // Estado para indicar se o processo de envio está em andamento
  isEdit = false;  // Indica se o formulário é para editar um usuário existente

  constructor(
    private fb: FormBuilder,  // Injeção do FormBuilder para criar o formulário reativo
    private userService: UserService,  // Serviço que comunica com o backend para criar/editar usuário
    private dialogRef: MatDialogRef<UserForm>,  // Referência para controlar o modal
    private snackBar: MatSnackBar,  // Serviço para mostrar mensagens de feedback (snackBar)
    @Inject(MAT_DIALOG_DATA) public data: User | null  // Dados do usuário para editar, se houver
  ) {
    this.userForm = this.createForm();  // Inicializando o formulário com validações
    this.isEdit = !!data;  // Se houver dados, significa que é um formulário de edição
  }

  ngOnInit(): void {
    // Se há dados de usuário, preenche os campos do formulário para edição
    if (this.data) {
      this.userForm.patchValue({
        name: this.data.name,
        email: this.data.email,
        phone: this.data.phone
      });
    }
  }

  // Método para criar o formulário com suas respectivas validações
  private createForm(): FormGroup {
    return this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[\d\s\-\(\)]+$/)]]
    });
  }

  // Método chamado ao submeter o formulário
  onSubmit(): void {
    if (this.userForm.valid) {
      this.loading = true;  // Indica que a requisição está em andamento
      const userData: User = this.userForm.value;  // Obtém os dados do formulário

      // Se for edição, chama o serviço de atualização, caso contrário, chama o serviço de criação
      const operation = this.isEdit && this.data
        ? this.userService.updateUser(this.data.id!, userData)
        : this.userService.createUser(userData);

      operation.subscribe({
        next: (user) => {
          this.snackBar.open(
            `Usuário ${this.isEdit ? 'atualizado' : 'criado'} com sucesso!`,  // Mensagem de sucesso
            'Fechar',
            { duration: 3000 }
          );
          this.dialogRef.close(true);  // Fecha o modal e retorna sucesso
        },
        error: (error) => {
          console.error('Erro ao salvar usuário:', error);  // Log do erro
          let errorMessage = 'Erro ao salvar usuário';

          // Verifica se houve erros de validação no backend e personaliza a mensagem de erro
          if (error.status === 422) {
            const errors = error.error.errors;
            if (errors.email) {
              errorMessage = errors.email[0];
            } else if (errors.name) {
              errorMessage = errors.name[0];
            } else if (errors.phone) {
              errorMessage = errors.phone[0];
            }
          } else if (error.status === 409) {
            errorMessage = 'Email já está em uso';
          }

          this.snackBar.open(errorMessage, 'Fechar', { duration: 5000 });  // Exibe o erro na interface
          this.loading = false;  // Finaliza o carregamento
        },
        complete: () => {
          this.loading = false;  // Garantir que o estado de carregamento será encerrado
        }
      });
    } else {
      this.markFormGroupTouched();  // Marca todos os campos como tocados para exibir erros de validação
    }
  }

  // Marca todos os controles do formulário como tocados
  private markFormGroupTouched(): void {
    Object.keys(this.userForm.controls).forEach(key => {
      const control = this.userForm.get(key);
      control?.markAsTouched();
    });
  }

  // Método para cancelar a ação e fechar o modal
  onCancel(): void {
    this.dialogRef.close(false);
  }
}
