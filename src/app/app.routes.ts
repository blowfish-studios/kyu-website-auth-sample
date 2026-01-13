import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { CallbackComponent } from './pages/callback/callback.component';
import { HomeComponent } from './pages/home/home.component';
import { PlayerComponent } from './pages/player/player.component';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'auth/callback', component: CallbackComponent },
  { path: 'home', component: HomeComponent },
  { path: 'player', component: PlayerComponent },
  { path: '**', redirectTo: '' }
];
