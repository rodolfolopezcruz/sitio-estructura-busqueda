import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

/**
 * Footer layout for the firearms education page.
 * Links, disclaimer and legal emphasis.
 */
@Component({
  selector: 'app-section-footer',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './section-footer.component.html',
  styleUrl: './section-footer.component.css',
})
export class SectionFooterComponent {}
