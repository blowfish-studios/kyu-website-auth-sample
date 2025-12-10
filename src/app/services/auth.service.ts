import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map, tap } from 'rxjs';

export interface TokenResponse {
  access_token: string;
  expires_in: number;
  refresh_token: string;
  scope: string[];
  token_type: string;
  id_token: string;
}

const AUTH_BASE_URL = 'https://api.kyu.lvl77.com';

const STATE_PAYLOAD = {
  type: 'PLAYER',
  platform: 'browser',
  url: 'http://localhost:4201/auth/callback',
  titleId: '71d07991-790d-46c2-82f0-4b272c9d102b'
} as const;

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly storageKey = 'kyu-oauth-token';

  buildAuthUrl(provider: 'google' | 'twitch'): string {
    const params = new URLSearchParams();
    params.set('state', btoa(JSON.stringify(STATE_PAYLOAD)));
    params.set('nonce', (Math.random() + 1).toString(36));

    return `${AUTH_BASE_URL}/v1/auth/${provider}?${params.toString()}`;
  }

  redirectToProvider(provider: 'google' | 'twitch'): void {
    window.location.href = this.buildAuthUrl(provider);
  }

  exchangeCode(code: string): Observable<string> {
    console.log('exchangeCode', code);
    const url = `${AUTH_BASE_URL}/v1/auth/token?code=${encodeURIComponent(code)}`;
    return this.http.get<TokenResponse>(url).pipe(
      map((response) => this.extractToken(response)),
      tap((token) => {
        console.log(`Received token: ${token}`);
        if (token) {
          this.storeToken(token);
        }
      })
    );
  }

  getStoredToken(): string | null {
    return localStorage.getItem(this.storageKey);
  }

  storeToken(token: string): void {
    localStorage.setItem(this.storageKey, token);
  }

  clearToken(): void {
    localStorage.removeItem(this.storageKey);
  }

  private extractToken(response: TokenResponse): string {
    const token = response.access_token;
    if (!token) {
      throw new Error('Token not present in response.');
    }

    return token;
  }
}
