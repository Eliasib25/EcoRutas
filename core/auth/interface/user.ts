export interface User {
  id: number;
  identificationtype: string;
  identification: string;
  names: string;
  lastnames: string;
  email: string;
  phone: string;
  address: string;
  neighborhood: string;
  userName: string;
  routesIdentification?: number;
  last_latitude?: number;
  last_longitude?: number;
}
