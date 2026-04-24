import { Component , OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonButtons, IonButton, IonIcon,
  IonList, IonCard, IonCardHeader, IonCardTitle, IonCardContent
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { calendarOutline, logOutOutline, personCircleOutline } from 'ionicons/icons';
import { UserService } from 'src/services/user-service';
import { Category } from 'src/interfaces/category';
import { CategoryService } from 'src/services/category-service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonButtons, IonButton, IonIcon,
    IonList, IonCard, IonCardHeader, IonCardTitle, IonCardContent
  ]
})
export class HomePage implements OnInit {
  user: any = null;
  categories: Category[] = [];

  constructor(
    private router: Router,
    private userService: UserService,
    private categoryService: CategoryService
  ) {
    addIcons({ calendarOutline, personCircleOutline, logOutOutline });
  }

  ngOnInit() {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      this.user = JSON.parse(storedUser);
    } else {
      this.router.navigate(['/login']);
    }

    this.categoryService.getCategory().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (err) => {
        console.error("Erreur de chargement des catégories.", err);
      }
    });
  }

  navigateTo(route: string) {
    this.router.navigate([route]);
  }

  goToReservations() {
    this.router.navigate(['/reservations']);
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

}
