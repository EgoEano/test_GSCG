import dotenv from 'dotenv';
import MainRepository from './repository.js';
import { createServiceResponse } from '../../core/services/responses/typedResponses.js';
import { shipmentStatuses } from './types.js';

import type { ServiceResponse } from '../../core/services/responses/typedResponses.js';
import type {  NewShipmentPayload, NewShipmentPayloadEntity, Shipments, ShipmentStatus } from './types.js';

dotenv.config();

export default class MainService {
    mainRepository: MainRepository;

    constructor() {
        this.mainRepository = new MainRepository();
    }

    async getShipments(): Promise<ServiceResponse> {
        const result = await this.mainRepository.getShipments();
        return createServiceResponse({
            success: true,
            data: result,
        });
    }

    async postShipments(p: NewShipmentPayload): Promise<ServiceResponse<boolean>> {
        console.log(p);
        console.log(p.code.length == 0);
        console.log(shipmentStatuses.includes(p.status as ShipmentStatus));

        if (!p || p.code.length == 0 || !shipmentStatuses.includes(p.status as ShipmentStatus)) {
            return createServiceResponse({
                success: false,
                errors: ['Wrong payload']
            });
        }

        const entity: NewShipmentPayloadEntity = {
            ...p,
            createdAt: Date.now().toString()
        }


        const result = await this.mainRepository.postShipments(entity);
        return createServiceResponse({
            success: result,
            errors: !result ? ['DB error'] : null,
        });
    }


    async getDBTest(): Promise<ServiceResponse> {
        const result = await this.mainRepository.getDBTest('test param');
        return createServiceResponse({
            success: result.length > 0,
            data: result,
        });
    }
}
