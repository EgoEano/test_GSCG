import { pool } from '../../core/services/connection/pool.js';

import type { PoolType } from '../../core/services/connection/poolFactory_psql.js';
import type { NewShipmentPayloadEntity, Shipments } from './types.js';

import mock from './mockDB.js';

export default class MainRepository {
    pool: PoolType;

    constructor() {
        this.pool = pool;
    }

    getShipments(): Shipments[] {
        const result = mock;
        return result;
    }

    postShipments(entity: NewShipmentPayloadEntity): boolean {
        try {
            const mockEntity: Shipments = {
                ...entity,
                id: Number(Math.random() * 1000),
                updatedAt: null
            };

            mock.push(mockEntity);
            return true;
        } catch (e) {
            console.error(e); //In prod - logger 
            return false; 
        }
    }

    /**
     * Returns test answer
     * @param {string} _param - Test argument
     * @returns {Promise<Object|null>} - Returns data or null
     */
    async getDBTest(_param: string): Promise<any[]> {
        const result = await this.pool.query('SELECT 1', []);
        return result.rows;
    }
}
