import { Routes } from '@angular/router';
import { SigninComponent } from './signin/signin.component';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
    {
        path: '',
        title: 'The Commissioner',
        pathMatch: 'full',
        component: HomeComponent
    },
    {
        path: 'signin',
        title: 'The Commissioner - Registro',
        component: SigninComponent
    },
    {
        path: 'login',
        title: 'The Commissioner - Iniciar Sesión',
        component: LoginComponent
    }
];
