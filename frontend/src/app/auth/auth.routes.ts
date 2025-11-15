import {Routes} from '@angular/router';
import {SignUp} from './features/sign-up/sign-up';
import {LogIn} from './features/log-in/log-in';

export const AUTH_ROUTES: Routes = [
    {
        path: 'log-in',
        component: LogIn,
        title: 'Log In',
    },
    {
        path: 'sign-up',
        component: SignUp,
        title: 'Sign Up',
    },
];