import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  ToastController,
  IonContent, IonHeader, IonToolbar, IonTitle, IonBackButton,
  IonButtons, IonButton, IonIcon, IonList, IonItem, IonLabel,
  IonThumbnail, IonNote, IonModal, IonInput, IonSelect,
  IonSelectOption, IonTextarea, IonChip
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import {
  calendarOutline, informationCircleOutline, closeOutline,
  waterOutline, sunnyOutline, cashOutline, shieldCheckmarkOutline,
  personOutline, mailOutline, peopleOutline, chatboxOutline,
  checkmarkCircleOutline, umbrellaOutline
} from 'ionicons/icons';
import { RouterModule } from '@angular/router';
import { Plage } from 'src/interfaces/plages';
import { PlageService } from 'src/services/plage-service';
import { ReservationService } from '../services/reservations';

@Component({
  selector: 'app-plages',
  templateUrl: './plages.page.html',
  styleUrls: ['./plages.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    IonContent, IonHeader, IonToolbar, IonTitle, IonBackButton,
    IonButtons, IonButton, IonIcon, IonList, IonItem, IonLabel,
    IonThumbnail, IonNote, IonModal, IonInput, IonSelect,
    IonSelectOption, IonTextarea, IonChip
  ]
})
export class PlagesPage implements OnInit {
  isDetailOpen = false;
  isReservationOpen = false;
  selectedPlage: Plage | null = null;

  plageForReservation: Plage | null = null;

  reservation = { name: '', email: '', date: '', persons: 2, notes: '' };
  plages: Plage[] = [];

  constructor(
    private router: Router,
    private toastController: ToastController,
    private plageService: PlageService,
    private reservationService: ReservationService
  ) {
    addIcons({
      calendarOutline, informationCircleOutline, closeOutline,
      waterOutline, sunnyOutline, cashOutline, shieldCheckmarkOutline,
      personOutline, mailOutline, peopleOutline, chatboxOutline,
      checkmarkCircleOutline, umbrellaOutline
    });
  }

  ngOnInit() {
    this.plageService.getPlages().subscribe({
      next: (data) => this.plages = data,
      error: (err) => console.error('Erreur chargement plages', err)
    });
  }

  openDetail(plage: Plage) {
    this.selectedPlage = plage;
    this.isDetailOpen = true;
  }

  closeDetail() {
    this.isDetailOpen = false;
  }

  openReservation(plage: Plage) {
    this.plageForReservation = plage;
    this.reservation = { name: '', email: '', date: '', persons: 2, notes: '' };
    this.isDetailOpen = false;
    this.isReservationOpen = true;
  }

  closeReservation() {
    this.isReservationOpen = false;
    setTimeout(() => {
      if (!this.isReservationOpen) {
        this.plageForReservation = null;
        this.selectedPlage = null;
      }
    }, 300);
  }

  async confirmReservation() {
    if (!this.reservation.name || !this.reservation.email || !this.reservation.date) {
      const toast = await this.toastController.create({
        message: 'Veuillez remplir tous les champs obligatoires.',
        duration: 2000, color: 'warning', position: 'top'
      });
      toast.present();
      return;
    }

    const newReservation = {
      type: 'Plage',
      destination: this.plageForReservation?.name || '',
      date: this.reservation.date,
      persons: this.reservation.persons,
      total: (this.plageForReservation?.price || 0) * this.reservation.persons,
      name: this.reservation.name,
    };

    let userId = 1;
    const stored = localStorage.getItem('user');
    if (stored) {
      try { userId = JSON.parse(stored).id ?? 1; } catch { userId = 1; }
    }

    this.reservationService.createReservation(userId, newReservation).subscribe({
      next: async (saved) => {
        console.log('✅ Réservation sauvegardée :', saved);
        this.closeReservation();
        const toast = await this.toastController.create({
          message: `Excursion réservée à ${this.plageForReservation?.name} ! 🏖️`,
          duration: 3000, color: 'success', position: 'top'
        });
        toast.present();
      },
      error: async (err) => {
        console.error('Erreur réservation', err);
        const toast = await this.toastController.create({
          message: `Erreur : ${err.error?.message || 'Impossible de réserver'}`,
          duration: 3000, color: 'danger', position: 'top'
        });
        toast.present();
      }
    });
  }

  goToReservations() {
    this.router.navigate(['/reservations']);
  }
}