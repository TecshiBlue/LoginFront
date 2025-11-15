import { Routes } from '@angular/router';
import { privateGuard, publicGuard } from './core/guards/auth.guards';

export const routes: Routes = [

    //rutas publicas
    {
        path: 'auth',
        canActivate: [publicGuard],
        loadChildren: () => import('./auth/auth.routes').then(m => m.AUTH_ROUTES),
    },

    //rutas privadas
    {
        path: '',
        canActivate: [privateGuard],
        loadComponent: () => import('./shared/ui/layout/layout').then(m => m.Layout),
        
    }
];
