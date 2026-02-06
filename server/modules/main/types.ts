export const shipmentStatuses = [
    'created',
    'processing',
    'shipped',
    'in_transit',
    'delivered',
    'cancelled',
] as const;
  
export type ShipmentStatus = typeof shipmentStatuses[number];

export interface NewShipmentPayload {
    code: string;
    status: ShipmentStatus;
}

export interface NewShipmentPayloadEntity {
    createdAt: string;
}

export interface Shipments extends NewShipmentPayloadEntity {
    id: number;
    updatedAt: string | null;
}