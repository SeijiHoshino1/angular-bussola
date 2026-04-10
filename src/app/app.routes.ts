import { Routes } from '@angular/router';
import { TravelForms } from './feat/forms/forms';

export const routes: Routes = [
    {
        path: 'home',
        component: TravelForms,
        title: 'Viagem'
    }
];
