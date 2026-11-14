export interface Endpoint {
  id: string;
  name: string;
  ingestToken: string;
  destinationUrl: string;
  isActive: boolean;
  createdAt: Date;
}
