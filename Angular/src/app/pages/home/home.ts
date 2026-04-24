import { OnInit, Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ParcService } from '../../services/parc-service';
import { PlageService } from '../../services/plage-service';
import { Parc } from '../../interfaces/parcs';
import { Plage } from '../../interfaces/plages';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  parcs: Parc[] = [];
  plages: Plage[] = [];

  isLoadingParcs = true;
  isLoadingPlages = true;

  errorParcs: string | null = null;
  errorPlages: string | null = null;

  constructor(
    private parcService: ParcService,
    private plageService: PlageService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.parcService.getParcs().subscribe({
      next: (data: Parc[]) => {
        this.parcs = data;
        this.isLoadingParcs = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('❌ parcs error:', err);
        this.errorParcs = 'Erreur lors du chargement des parcs.';
        this.isLoadingParcs = false;
        this.cdr.detectChanges();
      }
    });

    this.plageService.getPlages().subscribe({
      next: (data: Plage[]) => {
        this.plages = data;
        this.isLoadingPlages = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('❌ plages error:', err);
        this.errorPlages = 'Erreur lors du chargement des plages.';
        this.isLoadingPlages = false;
        this.cdr.detectChanges();
      }
    });
  }
}