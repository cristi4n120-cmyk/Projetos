
export enum ShippingType {
  FOB = 'FOB',
  CIF = 'CIF'
}

export enum ClientType {
  CONTRIBUTOR = 'Contribuinte',
  NON_CONTRIBUTOR = 'Não contribuinte'
}

export enum MovementType {
  SALE = 'Venda',
  SALE_FINAL_CONSUMER = 'Venda consumidor final',
  SAMPLE = 'Amostra',
  TRIANGULATION = 'Triangulação',
  SALE_NON_CONTRIBUTOR = 'Venda não contribuinte',
  FUTURE_DELIVERY = 'Entrega futura',
  SIMPLE_REMITTANCE = 'Simples remessa',
  EXPORT = 'Exportação'
}

export enum PaymentType {
  CASH = 'À vista',
  BILLED = 'Faturado'
}

export enum LoadStatus {
  TRANSIT = 'Em Trânsito',
  ARRIVED = 'Chegou',
  IDENTIFIED = 'Identificado',
  BILLED = 'Faturado',
  DISPATCHED = 'Saiu',
  CANCELLED = 'Cancelado'
}

export enum UserRole {
  ADMIN = 'Administrador',
  OPERATOR = 'Operador Logístico',
  VIEWER = 'Visualizador'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  avatar?: string;
  username?: string;
}

export interface Carrier {
  id: string;
  name: string;
  cnpj: string;
  contact: string;
  email: string;
  phone: string;
  status: 'Ativo' | 'Inativo';
  fleetType?: string;
}

export interface Client {
  id: string;
  name: string;
  cnpj: string;
  contact: string;
  email: string;
  phone: string;
  type: ClientType;
  address: string;
}

export interface Material {
  id: string;
  code: string;
  description: string;
  unit: string;
  category: string;
  status: 'Ativo' | 'Inativo';
}

export interface LoadItem {
  id: string;
  code: string;
  description: string;
  quantity: number;
  unit: string;
}

export interface Load {
  id: string;
  portCode: string;
  date: string;
  shippingType: ShippingType;
  destinationCity: string;
  destinationUF: string;
  carrier?: string;
  logisticsNotes?: string;
  client: string;
  cnpjCpf?: string;
  clientType: ClientType;
  items: LoadItem[];
  movementType: MovementType;
  hasDifal: boolean;
  difalPercent?: number;
  canComplement: boolean;
  paymentType: PaymentType;
  paymentTerm?: string;
  paymentNotes?: string;
  status: LoadStatus;
  updatedAt: string;
  paymentProof?: string;
  difalGuide?: string;
}

export interface SystemSettings {
  companyName: string;
  companyCnpj: string;
  portCodePrefix: string;
  defaultShippingType: ShippingType;
  autoArchiveDays: number;
  difalRates: Record<string, number>;
  erpWebhookUrl: string;
  apiKey: string;
  notificationEmail: string;
  darkMode: boolean;
  requirePaymentProof: boolean;
  requireDifalGuide: boolean;
  notifyOnBilled: boolean;
  notifyOnCancelled: boolean;
  lockBilledLoads: boolean;
  autoDispatchAfterBilling: boolean;
}

export type NotificationType = 'success' | 'info' | 'warning' | 'danger';

export interface Notification {
  id: string;
  title: string;
  description: string;
  type: NotificationType;
  time: string;
  read: boolean;
}

export interface OperationUnit {
  id: string;
  name: string;
  state: string;
  code: string;
}
