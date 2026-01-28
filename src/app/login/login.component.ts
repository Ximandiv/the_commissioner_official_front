import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/supabase_auth/auth-service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  standalone: true
})
export class LoginComponent {
  private authService = inject(AuthService);

  errorLabelMsg = '';

  userForm = new FormGroup({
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

  async handleLogin(){
    this.errorLabelMsg = '';
    if (!this.userForm.valid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const { email, password } = this.userForm.getRawValue();

    const { data, error} = await this.authService.login(email, password);

    if(error !== null){
      this.errorLabelMsg = 'Algo ha salido mal. Intenta de nuevo más tarde.';
      return;
    }

    console.info("Logged in successfully");
  }
}
