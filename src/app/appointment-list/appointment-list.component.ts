import { Component } from '@angular/core';
import { Appointment } from '../models/appointment';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})
export class AppointmentListComponent implements OnInit{


  newAppointmentTitle : string = ""
  newAppointmentDate : Date = new Date()

  appointments:Appointment[] = []


  //25. This component get inititlizwed
  // Below our properties  
  ngOnInit(): void {
    console.log('List Component Loaded')
    let savedAppointments = localStorage.getItem('appointments')
    
    // if no this.appointments then savedappointments will be null or undefined 
    this.appointments = savedAppointments ? JSON.parse(savedAppointments) : [];
  }

  // 20 and 21
  addAppointment(){
    // alert(this.newAppointmentTitle + " " + this.newAppointmentDate) //check 2 way data binding working
    if(this.newAppointmentTitle.trim() && this.newAppointmentDate){
          //create an appointment
          let newAppointment : Appointment = {
              id: Date.now(),
              title : this.newAppointmentTitle,
              date : this.newAppointmentDate
          }

          this.appointments.push(newAppointment);

          // clear the input field in app 
          this.newAppointmentDate = new Date();
          this.newAppointmentTitle = ""

          // alert(this.appointments.length)

          // 24. save data in local storgae by conveting them into JSON 
          localStorage.setItem('appointments',JSON.stringify(this.appointments))

          // On refresh data will disappear so for this we need to load our application 
    }
    else{
       if(!this.newAppointmentTitle.trim()){
        alert('Please Insert Description');
       }
    }
  }

  // 23 removing an appoint ment 
  deleteAppointment(idx:number){
    this.appointments.splice(idx,1);

    // 24. save data in local storgae by conveting them into JSON 
    localStorage.setItem('appointments',JSON.stringify(this.appointments))
  }
}
