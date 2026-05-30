export interface Customer {
  id?: number;
  name: string;
  email: string;
  phone: string;

  deliveryAddresses: DeliveryAddress[];
}

export interface DeliveryAddress {
  id?: number;
  name: string;
  buildingNo: string;
  street: string;
}