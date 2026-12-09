import { Routes } from '@angular/router';
import { RecipeCatalogComponent } from './pages/recipe-catalog/recipe-catalog.component';
import { RecipeDetailComponent } from './pages/recipe-detail/recipe-detail.component';
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'recipes',
    pathMatch: 'full'
  },
  {
    path: 'recipes',
    component: RecipeCatalogComponent,
    data: { breadcrumb: 'Catàleg' }
  },
  {
    path: 'recipes/:id',
    component: RecipeDetailComponent,
    data: { breadcrumb: 'Detall de la recepta' }
  },
  {
    path: 'login',
    component: LoginComponent,
    data: { breadcrumb: 'Iniciar sessió' }
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],
    data: { breadcrumb: 'El meu espai' }
  },
  {
    path: 'help',
    loadChildren: () =>
      import('./pages/help/help.routes').then(m => m.helpRoutes)
  },
  {
    path: '**',
    redirectTo: 'recipes'
  }
];