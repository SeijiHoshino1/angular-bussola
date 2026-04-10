import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'forms',
  template: './forms.html',
  imports: [FormsModule],
  templateUrl: './forms.html',
  styleUrls: ['./forms.css']
})

export class TravelForms{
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