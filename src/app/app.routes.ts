import { Routes } from '@angular/router';
import { RegisterUser } from './register-user/register-user';

export const routes: Routes = [
    { path: '', component: RegisterUser },
    { path: 'register', component: RegisterUser }
];
