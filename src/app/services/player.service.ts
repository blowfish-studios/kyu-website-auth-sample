import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { AuthService } from './auth.service';
import { PlayerResponse } from '../pages/player/player.model';
import { APP_SETTINGS } from '../app.settings';

@Injectable({ providedIn: 'root' })
export class PlayerService {
  private readonly http = inject(HttpClient);
  private readonly authService = inject(AuthService);

  getCurrentPlayer(): Observable<PlayerResponse> {
    const token = this.authService.getStoredToken();
    const headers = token
      ? new HttpHeaders({ Authorization: `Bearer ${token}` })
      : undefined;

    return this.http.get<PlayerResponse>(`${APP_SETTINGS.authBaseUrl}/v1/players/@me`, {
      headers
    });
  }
}
