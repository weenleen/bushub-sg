export interface BusStop {
  BusStopCode: string;
  RoadName: string;
  Description: string;
  Latitude: number;
  Longitude: number;
}

export interface BusService {
  ServiceNo: string;
  Operator: string;
  Direction: number;
  OriginCode: string;
  DestinationCode: string;
}
