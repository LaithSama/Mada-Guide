import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonBackButton,
  IonButtons, IonButton, IonIcon, IonCard, IonCardHeader,
  IonCardTitle, IonCardSubtitle, IonCardContent, IonBadge,
  IonModal, IonItem, IonInput, IonSelect, IonSelectOption,
  IonTextarea, IonLabel, IonList, IonChip,
  ToastController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  calendarOutline, informationCircleOutline, closeOutline,
  leafOutline, flagOutline, cashOutline, timeOutline, peopleOutline,
  personOutline, mailOutline, chatboxOutline, checkmarkCircleOutline
} from 'ionicons/icons';

import { Parcs } from 'src/interfaces/parcs';
import { ParcService } from 'src/services/parc-service';
import { ReservationService } from '../services/reservations';

@Component({
  selector: 'app-parcs',
  templateUrl: './parcs.page.html',
  styleUrls: ['./parcs.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle, IonBackButton,
    IonButtons, IonButton, IonIcon, IonCard, IonCardHeader,
    IonCardTitle, IonCardSubtitle, IonCardContent, IonBadge,
    IonModal, IonItem, IonInput, IonSelect, IonSelectOption,
    IonTextarea, IonLabel, IonList, IonChip
  ]
})
export class ParcsPage implements OnInit {
  isDetailOpen = false;
  isReservationOpen = false;
  selectedParc: Parcs | null = null;

  parcForReservation: Parcs | null = null;

  reservation = { name: '', email: '', date: '', persons: 2, notes: '' };
  parcs: Parcs[] = [];

  constructor(
    private router: Router,
    private toastController: ToastController,
    private parcService: ParcService,
    private reservationService: ReservationService
  ) {
    addIcons({
      calendarOutline, informationCircleOutline, closeOutline,
      leafOutline, flagOutline, cashOutline, timeOutline, peopleOutline,
      personOutline, mailOutline, chatboxOutline, checkmarkCircleOutline
    });
  }

  ngOnInit() {
    this.parcService.getParcs().subscribe({
      next: (data) => this.parcs = data,
      error: (err) => console.error('Erreur du chargement des parcs', err)
    });
  }

  openDetail(parc: Parcs) {
    this.selectedParc = parc;
    this.isDetailOpen = true;
  }

  closeDetail() {
    this.isDetailOpen = false;
  }

  openReservation(parc: Parcs) {
    this.parcForReservation = parc;
    this.reservation = { name: '', email: '', date: '', persons: 2, notes: '' };
    this.isDetailOpen = false;
    this.isReservationOpen = true;
  }

  closeReservation() {
    this.isReservationOpen = false;
    setTimeout(() => {
      if (!this.isReservationOpen) {
        this.parcForReservation = null;
        this.selectedParc = null;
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
      type: 'Parc',
      destination: this.parcForReservation?.name || '',
      date: this.reservation.date,
      persons: this.reservation.persons,
      total: (this.parcForReservation?.price || 0) * this.reservation.persons,
      name: this.reservation.name,
    };

    let userId = 1;
    const stored = localStorage.getItem('user');
    if (stored) {
      try { userId = JSON.parse(stored).id ?? 1; } catch { userId = 1; }
    }

    this.reservationService.createReservation(userId, newReservation).subscribe({
      next: async (saved) => {
        console.log('✅ Réservation parc sauvegardée :', saved);
        this.closeReservation();
        const toast = await this.toastController.create({
          message: `Réservation confirmée pour ${this.parcForReservation?.name} ! 🌿`,
          duration: 3000, color: 'success', position: 'top'
        });
        toast.present();
      },
      error: async (err) => {
        console.error('Erreur réservation parc', err);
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