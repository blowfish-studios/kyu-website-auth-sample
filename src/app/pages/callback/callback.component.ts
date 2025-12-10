import {Component, OnInit, inject, signal, DestroyRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth-callback',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './callback.component.html',
  styleUrl: './callback.component.css'
})
export class CallbackComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);
  private destroyRef = inject(DestroyRef);

  readonly error = signal<string | null>(null);
  readonly isLoading = signal(true);

  ngOnInit(): void {
    const code = this.route.snapshot.queryParamMap.get('code');

    if (!code) {
      this.isLoading.set(false);
      this.error.set('Missing authorization code.');
      return;
    }

    this.authService
      .exchangeCode(code)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          void this.router.navigate(['/home']);
        },
        error: (err) => {
          this.isLoading.set(false);
          this.error.set(err?.message ?? 'Unable to exchange authorization code.');
        }
      });
  }
}
