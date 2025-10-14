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
  userForm: FormGroup;
  loading = false;
  isEdit = false;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private dialogRef: MatDialogRef<UserForm>,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: User | null
  ) {
    this.userForm = this.createForm();
    this.isEdit = !!data;
  }

  ngOnInit(): void {
    if (this.data) {
      this.userForm.patchValue({
        name: this.data.name,
        email: this.data.email,
        phone: this.data.phone
      });
    }
  }

  private createForm(): FormGroup {
    return this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[\d\s\-\(\)]+$/)]]
    });
  }

  onSubmit(): void {
    if (this.userForm.valid) {
      this.loading = true;
      const userData: User = this.userForm.value;

      const operation = this.isEdit && this.data
        ? this.userService.updateUser(this.data.id!, userData)
        : this.userService.createUser(userData);

      operation.subscribe({
        next: (user) => {
          this.snackBar.open(
            `Usuário ${this.isEdit ? 'atualizado' : 'criado'} com sucesso!`,
            'Fechar',
            { duration: 3000 }
          );
          this.dialogRef.close(true);
        },
        error: (error) => {
          console.error('Erro ao salvar usuário:', error);
          let errorMessage = 'Erro ao salvar usuário';
          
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

          this.snackBar.open(errorMessage, 'Fechar', { duration: 5000 });
          this.loading = false;
        },
        complete: () => {
          this.loading = false;
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.userForm.controls).forEach(key => {
      const control = this.userForm.get(key);
      control?.markAsTouched();
    });
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}