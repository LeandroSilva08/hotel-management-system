import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LoginComponent } from './components/auth/employee/login/login.component';
import { RegisterComponent } from './components/auth/employee/register/register.component';
import { AuthNotLoggedInGuard } from './services/authnologin/authnologin.service';
import { HomeComponent } from './components/home/home.component';
import { AuthGuardService } from './services/authguard/authguard.service';
import { ListComponent } from './components/Employee/employees/list/list.component';
import { ListCComponent } from './components/Employee/clients/list/list.component';
import { DetailsComponent } from './components/Employee/employees/details/details.component';
import { CreateComponent } from './components/Employee/employees/create/create.component';
import { DetailsCComponent } from './components/Employee/clients/details/details.component';
import { CreateCComponent } from './components/Employee/clients/create/create.component';
import { ListHComponent } from './components/Employee/hotels/list/list.component';
import { CreateHComponent } from './components/Employee/hotels/create/create.component';
import { DetailsHComponent } from './components/Employee/hotels/details/details.component';
import { ListEComponent } from './components/Employee/extras/list/list.component';
import { DetailsEComponent } from './components/Employee/extras/details/details.component';
import { CreateEComponent } from './components/Employee/extras/create/create.component';
import { ListPComponent } from './components/Employee/packages/list/list.component';
import { DetailsPComponent } from './components/Employee/packages/details/details.component';
import { CreatePComponent } from './components/Employee/packages/create/create.component';
import { ListBComponent } from './components/Employee/bedrooms/list/list.component';
import { DetailsBComponent } from './components/Employee/bedrooms/details/details.component';
import { CreateBComponent } from './components/Employee/bedrooms/create/create.component';
import { ListFComponent } from './components/Employee/features/list/list.component';
import { DetailsFComponent } from './components/Employee/features/details/details.component';
import { CreateFComponent } from './components/Employee/features/create/create.component';
import { ListRComponent } from './components/Employee/reservations/list/list.component';
import { CreateRComponent } from './components/Employee/reservations/create/create.component';
import { CreateMainComponent } from './components/Employee/reservations/create-main/create-main.component';
import { DetailsRComponent } from './components/Employee/reservations/details/details.component';
import { RegisterCComponent } from './components/auth/client/register/register.component';
import { LoginCComponent } from './components/auth/client/login/login.component';
import { ViewComponent } from './components/Employee/reservations/view/view.component';
import { DetailsCCComponent } from './components/Client/details/details.component';
import { HistoryComponent } from './components/Client/reservations/history/history.component';
import { ActiveReservationsComponent } from './components/Client/reservations/active-reservations/active-reservations.component';
import { ViewCComponent } from './components/Client/reservations/view/view.component';
import { DetailsCRComponent } from './components/Client/reservations/details/details.component';
import { CreateCMainComponent } from './components/Client/reservations/create-main/create-main.component';
import { LandingPageComponent } from './components/landing-page/landing-page.component';

const routes: Routes = [
  { path: 'login/employee', component: LoginComponent, canActivate: [AuthNotLoggedInGuard] },
  { path: 'register/employee', component: RegisterComponent, canActivate: [AuthNotLoggedInGuard] },
  { path: 'home', component: HomeComponent , canActivate: [AuthGuardService], data: {allowedUserTypes: ['employee', 'client']}},
  { path: 'employees/list', component: ListComponent, canActivate: [AuthGuardService], data: {allowedUserTypes: ['employee']}},
  { path: 'employee/details/:id', component: DetailsComponent, canActivate: [AuthGuardService], data: {allowedUserTypes: ['employee']}},
  { path: 'employee/create', component: CreateComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'clients/list', component:ListCComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'client/details/:id', component: DetailsCComponent, canActivate: [AuthGuardService], data: {allowedUserTypes: ['employee']}},
  { path: 'client/create', component: CreateCComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'hotels/list', component: ListHComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'hotels/create', component: CreateHComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'hotel/details/:id', component: DetailsHComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'extras/list', component: ListEComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'extra/details/:id', component: DetailsEComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'extras/create', component: CreateEComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'packages/list', component: ListPComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'package/details/:id', component: DetailsPComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'packages/create', component: CreatePComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'bedrooms/list', component: ListBComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'bedroom/details/:id', component: DetailsBComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'bedroom/create', component: CreateBComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'features/list', component: ListFComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'feature/details/:id', component: DetailsFComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'feature/create', component: CreateFComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'reservations/list', component: ListRComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'reservation/create', component: CreateMainComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'reservation/details/:id', component: DetailsRComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'reservation/view/:id', component: ViewComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['employee']}},
  { path: 'login/client', component: LoginCComponent, canActivate: [AuthNotLoggedInGuard] },
  { path: 'register/client', component: RegisterCComponent, canActivate: [AuthNotLoggedInGuard] },
  { path: 'client/client/details/:id', component: DetailsCCComponent, canActivate: [AuthGuardService], data: {allowedUserTypes: ['client']}},
  { path: 'client/history', component: HistoryComponent, canActivate: [AuthGuardService], data: {allowedUserTypes: ['client']}},
  { path: 'client/reservations', component: ActiveReservationsComponent, canActivate: [AuthGuardService], data: {allowedUserTypes: ['client']}},
  { path: 'client/reservation/view', component: ViewCComponent, canActivate: [AuthGuardService], data: {allowedUserTypes: ['client']}},
  { path: 'client/reservation/details/:id', component: DetailsCRComponent, canActivate: [AuthGuardService], data: {allowedUserTypes: ['client']}},
  { path: 'client/reservation/create', component: CreateCMainComponent, canActivate: [AuthGuardService], data: {allowedUserTypes:['client']}},
  { path: 'begin', component: LandingPageComponent, canActivate: [AuthNotLoggedInGuard] },
  { path: '', redirectTo: '/home', pathMatch: 'full' }, // Rota inicial
  { path: '**', redirectTo: '/home' } // Rota para tratar rotas não encontradas
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
