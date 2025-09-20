# AppointmentApp

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 16.1.6.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.

1. Create an angular project - ng new angular_app_name
2. To start Angular appplication - ng serve
3. To generate a new component - ng g component comp_name
4. Create an interface which is used to define the shape of an object — that is, its structure: properties and their types. It's a way to enforce type safety in your application, especially useful when dealing with data models, API responses, and component inputs/outputs.
5. create a interface - ng g interface foldername/interfacename
6. use directive to create loops in Angular
7. One way data binding -> {{var_name}} - Interpolation technique
8. two way data binding -> <input [(ngModel)]="newAppointmentTitle" placeholder="Appointment Description">
9. for 2 way binding imported forms module in module.ts
10. add event in angular - <button (click)="deleteAppointment(i)">DELETE</button>
11. looping in angular 
<ul>
    <li *ngFor="let appointment of appointments; index as i ">

        {{appointment.id}}
        {{appointment.title}}
        {{appointment.date | date : 'dd.MM.yyyy'}}

        <!-- // 23 removing an appoint ment  -->
        <button (click)="deleteAppointment(i)">DELETE</button>
        
    </li>
</ul>

12. save data in local storage 
  localStorage.setItem('appointments',JSON.stringify(this.appointments))

13. On refresh data will disappear though it is their in local storage, so we need to load the data from local storage on refresh 
14. we should load our data when that component get initialized, so we can use Life Cycle Hooks of angular (eg-: ngOnInit)
// in our component ts file
import { OnInit } from '@angular/core'; 
export class AppointmentListComponent implements OnInit{
        // implement the oninit interface 
        ngOnInit(): void {
                console.log('List Component Loaded')
                let savedAppointments = localStorage.getItem('appointments')
                
                // if no this.appointments then savedappointments will be null or undefined 
                this.appointments = savedAppointments ? JSON.parse(savedAppointments) : [];
        }

}

15. Add Bootstrap


* Commands
- ng new projectName
- Creates a new Angular project with the specified project name.



- ng serve
 - Builds the application and starts a web server to serve your application during development.



- ng serve --open
or
- ng serve -o
- Same as ng serve, but also opens your default web browser to the application.



- ng generate component componentName
or
- ng g c componentName
- Generates a new component with the specified name.


- ng generate service serviceName
or
- ng g s serviceName
- Generates a new service with the specified name.





- ng build
- Builds your application for production, creating a dist/ folder with the output.


- ng update
- Checks your application for outdated dependencies, and can also update them.
