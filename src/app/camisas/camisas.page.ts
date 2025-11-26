import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonSpinner, IonList, IonItem, IonLabel } from '@ionic/angular/standalone';
import { CamisaService } from '../services/camisa.service';
import { Camisa } from '../models/camisa.model';

@Component({
  selector: 'app-camisas',
  templateUrl: './camisas.page.html',
  styleUrls: ['./camisas.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonSpinner, IonList, IonItem, IonLabel, CommonModule, FormsModule]
})
export class CamisasPage implements OnInit {
  camisas: Camisa[] = [];
  loading: boolean = false;
  error: string = '';

  constructor(
    private camisaService: CamisaService,
    private router: Router
  ) { }

  ngOnInit() {
  }

  getCamisas() {
    this.loading = true;
    this.error = '';
    this.camisas = [];

    this.camisaService.getCamisas().subscribe({
      next: (data) => {
        this.camisas = data;
        if (!data || data.length === 0) {
          this.error = 'No hay camisas registradas en la base de datos.';
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al obtener camisas:', err);
        this.error = 'Error al obtener las camisas. Verifica la conexión con la API.';
        this.loading = false;
      }
    });
  }

  goToHome() {
    this.router.navigate(['/home']);
  }
}
