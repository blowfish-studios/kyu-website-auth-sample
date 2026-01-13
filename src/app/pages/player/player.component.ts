import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { catchError, of } from 'rxjs';

import { PlayerService } from '../../services/player.service';
import { PlayerResponse } from './player.model';

@Component({
  selector: 'app-player',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './player.component.html',
  styleUrl: './player.component.css'
})
export class PlayerComponent {
  private readonly playerService = inject(PlayerService);

  errorMessage = '';
  readonly player$ = this.playerService.getCurrentPlayer().pipe(
    catchError((error) => {
      console.error('Failed to load player', error);
      this.errorMessage = 'Unable to load player data. Check your session and try again.';
      return of(null as PlayerResponse | null);
    })
  );
}
