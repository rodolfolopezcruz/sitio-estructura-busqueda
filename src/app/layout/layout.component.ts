import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { BreadcrumComponent } from '../component/shared/breadcrum/breadcrum.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterModule, BreadcrumComponent, FormsModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {
  quickQuery = '';

  constructor(private router: Router) {

  }

  goSearch(): void {
    const q = (this.quickQuery || '').trim();
    this.router.navigate(['/busqueda'], { queryParams: { q } });
  }
}
