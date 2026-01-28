import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/supabase_auth/auth-service';

@Component({
  selector: 'app-signin',
  imports: [ReactiveFormsModule],
  templateUrl: './signin.component.html',
  styleUrl: './signin.component.css',
  standalone: true
})
export class SigninComponent {
  private authService = inject(AuthService);

  confirmationLabel = '';

  userForm = new FormGroup({
    username: new FormControl<string>(
      '',
      {
        nonNullable: true,
        validators:
        [
          Validators.required,
          Validators.minLength(4),
          Validators.maxLength(30)
        ]
      }),

    email: new FormControl<string>(
      '',
      {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.email
        ]
    }),

    password: new FormControl<string>(
      '',
      {
        nonNullable: true,
        validators:
        [
          Validators.required,
          Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&#])[A-Za-z\\d@$!%*?&#]{8,64}$'
  )
        ]
    })
  });

  async handleSignup(){
    if (!this.userForm.valid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const { username, email, password } = this.userForm.getRawValue();

    await this.authService.signUp(
      username,
      email,
      password
    );

    this.confirmationLabel = 'Se ha enviado un correo a '
      + email + ' para confirmar la creación de tu usuario!'
  }
}
