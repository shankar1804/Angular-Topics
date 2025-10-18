import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PhoneComponent } from './phone/phone.component';
import { InterComponent } from './inter/inter.component';
import { PropComponent } from './prop/prop.component';
import { ClassComponent } from './class/class.component';
import { StyleComponent } from './style/style.component';
import { TwowayComponent } from './twoway/twoway.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IfComponent } from './if/if.component';
import { ForComponent } from './for/for.component';
import { CpipePipe } from './pipe/pipets/cpipe.pipe';
import { PipeComponent } from './pipe/pipe.component';
import { SwitchComponent } from './switch/switch.component';
import { ChildComponent } from './child/child.component';
import { ParentComponent } from './parent/parent.component';
import { RoutingModule } from './routing/routing.module';
import { FormsComponent } from './forms/forms.component';
import { EventComponent } from './event/event.component';
import { PipesComponent } from './pipes/pipes.component';
import { ReactiveformsComponent } from './reactiveforms/reactiveforms.component';
import { GridComponent } from './grid/grid.component';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule, DatePipe } from '@angular/common';
import { GetComponent } from './get/get.component';
import { CrudComponent } from './crud/crud.component';
import { environment } from 'src/environments/environment.prod';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { DividenComponent } from './dividen/dividen.component';
import { TimezoneComponent } from './timezone/timezone.component';


@NgModule({
  declarations: [
    AppComponent,
    PhoneComponent,
    InterComponent,
    PropComponent,
    ClassComponent,
    StyleComponent,
    TwowayComponent,
    IfComponent,
    ForComponent,
    CpipePipe,
    PipeComponent,
    SwitchComponent,
    ChildComponent,
    ParentComponent,
    FormsComponent,
    EventComponent,
    PipesComponent,
    ReactiveformsComponent,
    GridComponent,
    GetComponent,
    CrudComponent,
    DividenComponent,
    TimezoneComponent,   
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    RoutingModule,
    ReactiveFormsModule,
    HttpClientModule,
    CommonModule,
provideFirebaseApp(() => initializeApp(environment.firebaseConfig)),
provideFirestore(() => getFirestore())    
  ],
  providers: [ DatePipe],
  bootstrap: [AppComponent]
})
export class AppModule { }