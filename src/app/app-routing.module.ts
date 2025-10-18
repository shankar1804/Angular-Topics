import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ChildComponent } from './child/child.component';
import { ClassComponent } from './class/class.component';
import { CrudComponent } from './crud/crud.component';
import { DividenComponent } from './dividen/dividen.component';
import { EventComponent } from './event/event.component';
import { ForComponent } from './for/for.component';
import { FormsComponent } from './forms/forms.component';
import { GetComponent } from './get/get.component';
import { GridComponent } from './grid/grid.component';
import { IfComponent } from './if/if.component';
import { InterComponent } from './inter/inter.component';
import { ParentComponent } from './parent/parent.component';
import { PhoneComponent } from './phone/phone.component';
import { PipeComponent } from './pipe/pipe.component';
import { PipesComponent } from './pipes/pipes.component';
import { PropComponent } from './prop/prop.component';
import { ReactiveformsComponent } from './reactiveforms/reactiveforms.component';
import { ChangePasswordComponent } from './routing/component/change-password/change-password.component';
import { LoginComponent } from './routing/component/login/login.component';
import { SignupComponent } from './routing/component/signup/signup.component';
import { RoutingComponent } from './routing/routing.component';
import { StyleComponent } from './style/style.component';
import { SwitchComponent } from './switch/switch.component';
import { TimezoneComponent } from './timezone/timezone.component';
import { TwowayComponent } from './twoway/twoway.component';

const routes: Routes = [
  {path:'pipes',component:PipesComponent},
  {path:'phone',component:PhoneComponent},
  {path:'inter',component:InterComponent},
  {path:'prop',component:PropComponent},
  {path:'class',component:ClassComponent},
  {path:'style',component:StyleComponent},
  {path:'twoway',component:TwowayComponent},
  {path:'if',component:IfComponent},
  {path:'for',component:ForComponent},
  {path:'pipe',component:PipeComponent},
  {path:'switch',component:SwitchComponent},
  {path:'child',component:ChildComponent},
  {path:'parent',component:ParentComponent},
  {
    path:'routing',component:RoutingComponent,children:[
      {path:'login',component:LoginComponent},
      {path:'signup',component:SignupComponent},
      {path:'changepassword',component:ChangePasswordComponent},
    ]
  },
  {path:'forms',component:FormsComponent},
  {path:'event',component:EventComponent},
  {path:'reactiveforms',component:ReactiveformsComponent},
  {path:'grid',component:GridComponent},
  {path:'get',component:GetComponent},
  {path:'crud',component:CrudComponent},
  {path:'dividen',component:DividenComponent},
  {path:'timezone',component:TimezoneComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
