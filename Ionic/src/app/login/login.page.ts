import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonItem, IonInput, IonButton, IonIcon,
  ToastController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  leafOutline, mailOutline, lockClosedOutline, personOutline,
  eyeOutline, eyeOffOutline, logInOutline, personAddOutline
} from 'ionicons/icons';
import { UserService } from 'src/services/user-service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonItem, IonInput, IonButton, IonIcon
  ]
})
  export class LoginPage {
    isLogin = true;
    showPassword = false;

    loginData = { email: '', mdp: '' };
    registerData = { name: '', email: '', password: '', confirmPassword: '' };

    constructor(
      private router: Router,
      private toastController: ToastController,
      private userService: UserService
    ) {
      addIcons({
        leafOutline, mailOutline, lockClosedOutline, personOutline,
        eyeOutline, eyeOffOutline, logInOutline, personAddOutline
      });
    }

      async login() {
      if (!this.loginData.email || !this.loginData.mdp) {
        const toast = await this.toastController.create({
          message: 'Veuillez remplir tous les champs.',
          duration: 2000, color: 'warning', position: 'top'
        });
        toast.present();
        return;
      }

      this.userService.login(this.loginData).subscribe({
        next: async (user) => {
          if (user) {
            const toast = await this.toastController.create({
              message: 'Connexion réussie ! Bienvenue 🌴',
              duration: 2000, color: 'success', position: 'top'
            });
            toast.present();
            localStorage.setItem('user', JSON.stringify(user));
            this.router.navigate(['/home']);
          } else {
            const toast = await this.toastController.create({
              message: 'Email ou mot de passe incorrect.',
              duration: 2000, color: 'danger', position: 'top'
            });
            toast.present();
          }
        },
        error: async () => {
          const toast = await this.toastController.create({
            message: 'Erreur serveur.',
            duration: 2000, color: 'danger', position: 'top'
          });
          toast.present();
        }
      });
    }

    async register() {
      if (!this.registerData.email || !this.registerData.password) {
        const toast = await this.toastController.create({
          message: 'Veuillez remplir email et mot de passe.',
          duration: 2000, color: 'warning', position: 'top'
        });
        toast.present();
        return;
      }
      if (this.registerData.password !== this.registerData.confirmPassword) {
        const toast = await this.toastController.create({
          message: 'Les mots de passe ne correspondent pas.',
          duration: 2000, color: 'danger', position: 'top'
        });
        toast.present();
        return;
      }

    this.userService.createUser({
      nomCpl: this.registerData.name,
      email: this.registerData.email,
      mdp: this.registerData.password
    }).subscribe({
      next: async (user) => {
        const toast = await this.toastController.create({
          message: 'Compte créé avec succès ! 🎉',
          duration: 2000, color: 'success', position: 'top'
        });
        toast.present();
        this.isLogin = true;
      },
      error: async (err) => {
        const toast = await this.toastController.create({
          message: 'Erreur lors de l’inscription.',
          duration: 2000, color: 'danger', position: 'top'
        });
        toast.present();
      }
    });
  }
}
