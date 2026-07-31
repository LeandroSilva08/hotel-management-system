import { BrowserModule, } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule } from '@angular/core';
import { HTTP_INTERCEPTORS, HttpClientModule} from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatError, MatInputModule} from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatTableModule} from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { AppRoutingModule } from './app-routing.module';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog,MatDialogModule} from '@angular/material/dialog';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatCheckboxModule } from '@angular/material/checkbox'; 
import { MatRadioModule } from '@angular/material/radio';
import {MatExpansionModule} from '@angular/material/expansion';
import { AppComponent } from './app.component';
import { LoginComponent } from '../app/components/auth/employee/login/login.component'; // Importe o LoginComponent
import { RegisterComponent } from '../app/components/auth/employee/register/register.component';
import { JwtInterceptorService } from './services/jwtinterceptor/jwtinterceptor.service';
import { AuthGuardService } from './services/authguard/authguard.service';
import { AuthNotLoggedInGuard } from './services/authnologin/authnologin.service';
import { AuthService } from './services/auth/auth.service';
import { ToolbarComponent } from './components/tool-bar/tool-bar.component';
import { HomeEmployeeComponent } from './components/Employee/home/home.component';
import { HomeComponent } from './components/home/home.component';
import { CookieService } from 'ngx-cookie-service';
import { ListComponent } from './components/Employee/employees/list/list.component';
import { DetailsComponent } from './components/Employee/employees/details/details.component';
import { CreateComponent } from './components/Employee/employees/create/create.component';
import { ListCComponent } from './components/Employee/clients/list/list.component';
import { DetailsCComponent } from './components/Employee/clients/details/details.component';
import { CreateCComponent } from './components/Employee/clients/create/create.component';
import { ListHComponent } from './components/Employee/hotels/list/list.component';
import { DetailsHComponent } from './components/Employee/hotels/details/details.component';
import { ListEComponent } from './components/Employee/extras/list/list.component';
import { DetailsEComponent } from './components/Employee/extras/details/details.component';
import { CreateEComponent } from './components/Employee/extras/create/create.component';
import { ListPComponent } from './components/Employee/packages/list/list.component';
import { DetailsPComponent } from './components/Employee/packages/details/details.component';
import { CreatePComponent } from './components/Employee/packages/create/create.component';
import { CreateHComponent } from './components/Employee/hotels/create/create.component';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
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
import { HistoryComponent } from './components/Client/reservations/history/history.component';
import { HomeCComponent } from './components/Client/home/home.component';
import { DetailsCCComponent } from './components/Client/details/details.component';
import { DetailsCRComponent } from './components/Client/reservations/details/details.component';
import { ViewCComponent } from './components/Client/reservations/view/view.component';
import { ActiveReservationsComponent } from './components/Client/reservations/active-reservations/active-reservations.component';
import { CreateCMainComponent } from './components/Client/reservations/create-main/create-main.component';
import { LandingPageComponent } from './components/landing-page/landing-page.component';
@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    LoginCComponent, // Declare o LoginComponent
    RegisterComponent, // Declare o RegisterComponent
    RegisterCComponent,
    ToolbarComponent,
    HomeEmployeeComponent,
    HomeComponent,
  ],
  imports: [
    ListComponent,
    CreateComponent,
    CreateCComponent,
    ListCComponent,
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatSidenavModule,
    MatCardModule,
    MatSlideToggleModule,
    MatTableModule,
    MatPaginatorModule,
    MatInputModule,
    MatDialogModule,
    MatOptionModule,
    MatSelectModule,
    MatCheckboxModule,
    MatRadioModule,
    MatError,
    MatExpansionModule,
    DetailsComponent,
    DetailsCComponent,
    ListHComponent,
    DetailsHComponent,
    CreateHComponent,
    ListEComponent,
    DetailsEComponent,
    CreateEComponent,
    ListPComponent,
    DetailsPComponent,
    CreatePComponent,
    ListBComponent,
    DetailsBComponent,
    CreateBComponent,
    ListFComponent,
    DetailsFComponent,
    CreateFComponent,
    ListRComponent,
    CreateRComponent,
    CreateMainComponent,
    DetailsRComponent,
    ViewComponent,
    HistoryComponent,
    HomeCComponent,
    DetailsCCComponent,
    DetailsCRComponent,
    ViewCComponent,
    ActiveReservationsComponent,
    CreateCMainComponent,
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: JwtInterceptorService,
      multi: true,
    },
    AuthGuardService,
    AuthService,
    AuthNotLoggedInGuard,
    CookieService,
    LandingPageComponent,
],
  bootstrap: [AppComponent]
})
export class AppModule { }
