import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonBackButton,
  IonButtons, IonButton, IonIcon, IonCard, IonCardHeader,
  IonCardTitle, IonCardSubtitle, IonCardContent, IonBadge,
  AlertController, ToastController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  calendarOutline, peopleOutline, cashOutline, personOutline,
  compassOutline, closeCircleOutline, shareOutline
} from 'ionicons/icons';
import { ReservationService } from '../services/reservations';
import { Reservation } from 'src/interfaces/reservation';

@Component({
  selector: 'app-reservations',
  templateUrl: './reservations.page.html',
  styleUrls: ['./reservations.page.scss'],
  standalone: true,
  imports: [
    CommonModule, RouterModule,
    IonContent, IonHeader, IonToolbar, IonTitle, IonBackButton,
    IonButtons, IonButton, IonIcon, IonCard, IonCardHeader,
    IonCardTitle, IonCardSubtitle, IonCardContent, IonBadge
  ]
})
export class ReservationsPage implements OnInit {
  reservations: Reservation[] = [];
  userId: number = 1;

  constructor(
    private reservationService: ReservationService,
    private alertController: AlertController,
    private toastController: ToastController
  ) {
    addIcons({
      calendarOutline, peopleOutline, cashOutline, personOutline,
      compassOutline, closeCircleOutline, shareOutline
    });
  }

  ngOnInit() {
    const stored = localStorage.getItem('user');
    if (stored) {
      try {
        this.userId = JSON.parse(stored).id ?? 1;
      } catch {
        this.userId = 1;
      }
    }

    this.loadReservations();
  }

  loadReservations() {
    this.reservationService.getReservations(this.userId).subscribe({
      next: (data) => {
        this.reservations = data;
        console.log('✅ Réservations chargées :', data);
      },
      error: async (err) => {
        console.error('Erreur chargement réservations', err);
        const toast = await this.toastController.create({
          message: `Erreur chargement : ${err.error?.message || err.message || 'Problème serveur'}`,
          duration: 3000,
          color: 'danger',
          position: 'top'
        });
        toast.present();
      }
    });
  }

  async cancelReservation(index: number) {
    const res = this.reservations[index];
    const alert = await this.alertController.create({
      header: 'Annuler la réservation',
      message: 'Êtes-vous sûr de vouloir annuler cette réservation ?',
      buttons: [
        { text: 'Non', role: 'cancel' },
        {
          text: 'Oui, annuler',
          role: 'confirm',
          handler: () => {
            this.reservationService.deleteReservation(res.id!).subscribe({
              next: async () => {
                const toast = await this.toastController.create({
                  message: 'Réservation annulée avec succès.',
                  duration: 2000,
                  color: 'success',
                  position: 'top'
                });
                toast.present();
                this.loadReservations();
              },
              error: async (err) => {
                console.error('Erreur suppression', err);
                const toast = await this.toastController.create({
                  message: `Erreur suppression : ${err.error?.message || 'Problème serveur'}`,
                  duration: 3000,
                  color: 'danger',
                  position: 'top'
                });
                toast.present();
              }
            });
          }
        }
      ]
    });
    await alert.present();
  }

  async shareReservation(res: Reservation) {
    const toast = await this.toastController.create({
      message: `Réservation "${res.destination}" partagée ! 📤`,
      duration: 2000,
      color: 'primary',
      position: 'top'
    });
    toast.present();
  }
}