
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  RouterOutlet,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
   title = 'MIGDAN BEAUTY SALON';
 fechaMinima = new Date().toLocaleDateString('en-CA');

  reserva = {
    nombre: '',
    telefono: '',
    servicio: '',
    fecha: '',
    hora: '',
    mensaje: ''
  };

  enviarReserva() {
    const mensaje =
      `Hola, quiero reservar una cita en MIGDAN BEAUTY SALON.%0A` +
      `Nombre: ${encodeURIComponent(this.reserva.nombre)}%0A` +
      `Teléfono: ${encodeURIComponent(this.reserva.telefono)}%0A` +
      `Servicio: ${encodeURIComponent(this.reserva.servicio)}%0A` +
      `Fecha: ${encodeURIComponent(this.reserva.fecha)}%0A` +
      `Hora: ${encodeURIComponent(this.reserva.hora)}%0A` +
      `Mensaje: ${encodeURIComponent(this.reserva.mensaje)}`;

    // Reemplaza el número por el WhatsApp real del salón.
    const telefonoSalon = '59170000000';

    window.open(
      `https://wa.me/${telefonoSalon}?text=${mensaje}`,
      '_blank'
    );
  }
}
