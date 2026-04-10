import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TravelForms } from './feat/forms/forms';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TravelForms, CommonModule, FormsModule],
  templateUrl: './feat/forms/forms.html',
  styleUrl: './feat/forms/forms.css'
})
export class App {
  travelDetails = {
    nome: '',
    dataSaida: '',
    dataChegada: '',
    valor: null,
    destino: null
  };

  submitForm(form: any): void {
    if (form.valid) {
      console.log('Form data: ', this.travelDetails)
    }
  }
}
