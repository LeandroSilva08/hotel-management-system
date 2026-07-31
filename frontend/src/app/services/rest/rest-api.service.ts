import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from '../../models/Employee';
import { Client } from '../../models/Client';
import { Hotel } from '../../models/Hotel';
import { Extra } from '../../models/Extra';
import { Package } from '../../models/Package';
import { Bedroom } from '../../models/Bedroom';
import { RoomFeatures } from '../../models/RoomFeatures';
import { Reservation } from '../../models/Reservation';
import { Discount } from '../../models/Discount';

@Injectable({
  providedIn: 'root'
})
export class RestAPIService {
  private baseUrl = 'http://localhost:3000'; // URL base da sua API

  constructor(private http: HttpClient) { }

  // Método para obter todos os funcionários
  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.baseUrl}/employees`);
  }

  // Método para obter o perfil do empregado
  getProfile(id:string): Observable<Employee> {
    return this.http.get<Employee>(`${this.baseUrl}/employees/profile/${id}`);
  }

  // Método para atualizar o perfil do funcionário
  updateProfile(id:string,data: any): Observable<Employee> {
    return this.http.post<Employee>(`${this.baseUrl}/employees/profile/${id}`, data);
  }

  // Método para marcar um funcionário como inativo por ID
  changeStatusEmployee(id: string): Observable<Employee> {
    return this.http.post<Employee>(`${this.baseUrl}/employees/status/${id}`, {});
  }

  // Método para obter todos os clients
  getClients(): Observable<Client[]> {
    return this.http.get<Client[]>(`${this.baseUrl}/clients`);
  }

  // Método para calcular estatísticas de reservas e descontos de um cliente
  calculateClientStats(clientId: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/clients/calculateStats/${clientId}`);
  }
  
  // Método para obter o perfil do cliente 
  getClientProfile(id:string): Observable<Client> {
    return this.http.get<Client>(`${this.baseUrl}/clients/profile/${id}`);
  }
  
  // Método para atualizar o perfil do cliente
  updateClientProfile(id:string,data: any): Observable<Client> {
    return this.http.post<Client>(`${this.baseUrl}/clients/profile/${id}`, data);
  }
  
  // Método para marcar um cliente como inativo por ID
  changeStatusClient(id: string): Observable<Client> {
    return this.http.post<Client>(`${this.baseUrl}/clients/status/${id}`, {});
  }

  // Método para obter todos os hotéis
  getHotels(): Observable<Hotel[]> {
    return this.http.get<Hotel[]>(`${this.baseUrl}/hotels`);
  }

  // Método para obter um hotel específico pelo ID
  getHotel(id: string): Observable<Hotel> {
    return this.http.get<Hotel>(`${this.baseUrl}/hotels/${id}`);
  }

  // Método para criar um novo hotel
  createHotel(data: any): Observable<Hotel> {
    return this.http.post<Hotel>(`${this.baseUrl}/hotels/create`, data);
  }

  // Método para atualizar um hotel pelo ID
  updateHotel(id: string, data: any): Observable<Hotel> {
    return this.http.put<Hotel>(`${this.baseUrl}/hotels/${id}`, data);
  }

  // Método para listar todos os quartos de um hotel pelo ID do hotel
  listBedrooms(id: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/hotels/${id}/bedrooms`);
  }

  addHotelExtra(hotelId: string, extraId: string): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/hotels/${hotelId}/addExtra/${extraId}`, {});
  }

  removeHotelExtra(hotelId: string, extraId: string): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/hotels/${hotelId}/deleteExtra/${extraId}`);
  }

  getExtras(): Observable<Extra[]> {
    return this.http.get<Extra[]>(`${this.baseUrl}/extras`);
  }

  getExtraById(extraId: string): Observable<Extra> {
    return this.http.get<Extra>(`${this.baseUrl}/extras/${extraId}`);
  }

  createExtra(extra: Extra): Observable<Extra> {
    return this.http.post<Extra>(`${this.baseUrl}/extras/create`, extra);
  }

  updateExtra(extraId: string, updatedExtra: Extra): Observable<Extra> {
    return this.http.put<Extra>(`${this.baseUrl}/extras/edit/${extraId}`, updatedExtra);
  }
 
  deleteExtra(extraId: string): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/extras/delete/${extraId}`);
  }

  getPackages(): Observable<Package[]> {
    return this.http.get<Package[]>(`${this.baseUrl}/packages`);
  }

  getPackage(extraId: string): Observable<Package> {
    return this.http.get<Package>(`${this.baseUrl}/packages/${extraId}`);
  }

  createPackage(extra: Package): Observable<Package> {
    return this.http.post<Package>(`${this.baseUrl}/packages/create`, extra);
  }

  updatePackage(extraId: string, updatedExtra: Extra): Observable<Package> {
    return this.http.put<Package>(`${this.baseUrl}/packages/edit/${extraId}`, updatedExtra);
  }
 
  deletePackage(extraId: string): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/packages/delete/${extraId}`);
  }

  getBedrooms(): Observable<Bedroom[]> {
    return this.http.get<Bedroom[]>(`${this.baseUrl}/bedrooms`);
  }

  getBedroom(bedroomId: string): Observable<Bedroom> {
    return this.http.get<Bedroom>(`${this.baseUrl}/bedrooms/${bedroomId}`);
  }

  createBedroom(hotelId: string,bedroom: Bedroom): Observable<Bedroom> {
    return this.http.post<Bedroom>(`${this.baseUrl}/bedrooms/${hotelId}/create`, bedroom);
  }

  updateBedroom(bedroomId: string, updatedBedroom: Bedroom): Observable<Bedroom> {
    return this.http.put<Bedroom>(`${this.baseUrl}/bedrooms/edit/${bedroomId}`, updatedBedroom);
  }
 
  deleteBedroom(bedroomId: string): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/bedrooms/delete/${bedroomId}`);
  }

  filterBedrooms(filterCriteria: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/bedrooms/filter`, filterCriteria);
  }
  
  // Método para marcar um funcionário como inativo por ID
  changeStatusBedroom(id: string): Observable<Bedroom> {
    return this.http.post<Bedroom>(`${this.baseUrl}/bedrooms/status/${id}`, {});
  }

  getFeatures(): Observable<RoomFeatures[]> {
    return this.http.get<RoomFeatures[]>(`${this.baseUrl}/roomFeatures`);
  }

  getFeature(featureId: string): Observable<RoomFeatures> {
    return this.http.get<RoomFeatures>(`${this.baseUrl}/roomFeatures/${featureId}`);
  }

  createFeature(feature: RoomFeatures): Observable<RoomFeatures> {
    return this.http.post<RoomFeatures>(`${this.baseUrl}/roomFeatures/create`, feature);
  }

  updateFeature(featureId: string, updatedFeature: RoomFeatures): Observable<RoomFeatures> {
    return this.http.put<RoomFeatures>(`${this.baseUrl}/roomFeatures/edit/${featureId}`, updatedFeature);
  }
 
  deleteFeature(featureId: string): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/bedrooms/delete/${featureId}`);
  }

  addBedroomFeatures(bedroomId: string, featureIds: string[]): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/bedrooms/${bedroomId}/features/add`, { featureIds });
  }

  removeBedroomFeatures(bedroomId: string, featureId: string): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/bedrooms/${bedroomId}/feature/${featureId}/delete`);
  }

  addBedroomPackages(bedroomId: string, packageId: string): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/bedrooms/${bedroomId}/package/${packageId}/add`, {});
  }

  removeBedroomPackages(bedroomId: string, packageId: string): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/bedrooms/${bedroomId}/package/${packageId}/delete`);
  }

  getReservations(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.baseUrl}/reservations`);
  }

  getReservationsPerClient(clientId: string): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.baseUrl}/reservations/perClient/${clientId}`);
  }

  getReservation(id: string): Observable<Reservation> {
    return this.http.get<Reservation>(`${this.baseUrl}/reservations/${id}`);
  }

  markAsConfirmed(id: string): Observable<any> {
    return this.http.put(`${this.baseUrl}/reservations/${id}/confirm`, {});
  }

  markAsCanceled(id: string): Observable<any> {
    return this.http.put(`${this.baseUrl}/reservations/${id}/cancel`, {});
  }

  markAsPaid(id: string): Observable<any> {
    return this.http.put(`${this.baseUrl}/reservations/${id}/markAsPaid`, {});
  }

  checkAvailableBedrooms(hotelId: string, startDate: Date, endDate: Date): Observable<any> {
    return this.http.post(`${this.baseUrl}/reservations/checkAvailableBedrooms/${hotelId}`, { startDate, endDate });
  }

  validateTimeInterval(startDate: Date, endDate: Date): Observable<any> {
    // Certifique-se de converter as datas para objetos Date
    const formattedStartDate = startDate instanceof Date ? startDate.toISOString() : null;
    const formattedEndDate = endDate instanceof Date ? endDate.toISOString() : null;

    return this.http.post(`${this.baseUrl}/reservations/validateTimeInterval`, { startDate: formattedStartDate, endDate: formattedEndDate });
  } 

  createReservation(data: FormData): Observable<any> {
    return this.http.post(`${this.baseUrl}/reservations/create`, data);
  }

  ClientcreateReservation(data: FormData): Observable<any> {
    return this.http.post(`${this.baseUrl}/reservations/client/create`, data);
  }

  markDiscountAsUsed(discountId: string): Observable<Discount> {
    return this.http.post<Discount>(`${this.baseUrl}/discounts/${discountId}/markAsUsed`, {});
  }

  getDiscount(discountId: string): Observable<Discount> {
    return this.http.get<Discount>(`${this.baseUrl}/discounts/${discountId}`);
  }

  updateReservation(reservationId: string, data: FormData): Observable<any> {
    return this.http.post(`${this.baseUrl}/reservations/${reservationId}/update`, data);
  }

  checkAvailableBedroomsExcludingReservation(hotelId: string,reservationId: string, startDate: Date, endDate: Date): Observable<any> {
    return this.http.post(`${this.baseUrl}/reservations/checkAvailableBedroomsExcludingReservation/${hotelId}/${reservationId}`, { startDate, endDate });
  }

  getSimpleReservation(id: string): Observable<Reservation> {
    return this.http.get<Reservation>(`${this.baseUrl}/reservations/${id}/SimpleReservation`);
  }

  getDiscounts(clientId: string): Observable<Discount[]> {
    return this.http.get<Discount[]>(`${this.baseUrl}/discounts/discounts/${clientId}`);
  }

}