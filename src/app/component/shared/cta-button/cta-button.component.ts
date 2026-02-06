import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

/**
 * Reusable call-to-action button.
 * variant: 'primary' | 'outline'
 * route: optional router link; if not set, use (click) on the host.
 */
@Component({
  selector: 'app-cta-button',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './cta-button.component.html',
  styleUrl: './cta-button.component.css',
})
export class CtaButtonComponent {
  @Input() label = 'Ver más';
  @Input() variant: 'primary' | 'outline' = 'primary';
  @Input() route: string | null = null;
  @Input() fragment: string | null = null;
  @Input() type: 'button' | 'submit' = 'button';
}
