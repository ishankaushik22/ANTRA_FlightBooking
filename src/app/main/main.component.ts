import { formatDate } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  standalone: false,
  styleUrl: './main.component.scss',
})
export class MainComponent {
  flightSelect = '';
  departureFlight = new Date();
  returnFlight = new Date();
  dateToday = new Date();
  onSubmit() {
    if (this.flightSelect === 'oneWayFlight') {
      let depart = new Date(this.departureFlight);
      if (depart <= this.dateToday) {
        alert('WARNING: Your departure date should be after ' + this.dateToday);
      } else {
        alert('You have booked a one-way flight on ' + this.departureFlight);
      }
    } else {
      let depart = new Date(this.departureFlight);
      let returnal = new Date(this.returnFlight);

      if (depart <= this.dateToday) {
        alert('WARNING: Your departure date should be after ' + this.dateToday);
      } else if (returnal < depart) {
        alert(
          'WARNING: Your return  date should be after your departure date !',
        );
      } else {
        alert(
          'You have booked a return flight, departing on ' +
            this.departureFlight +
            ' and returning on ' +
            this.returnFlight,
        );
      }
    }
  }
}
