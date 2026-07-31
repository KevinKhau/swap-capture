import { TestBed } from "@angular/core/testing";
import { NpvService } from "./npv.service";
import { Swap } from "../models/swap.model";

describe('NpvService', () => {
    let service: NpvService;
    
    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(NpvService);
    });
    
    it('should calculate a positive NPV for Pay Fixed', () => {
        const swap: Swap = {
            id: '1',
            direction: 'Pay Fixed',
            notional: 1_000_000,
            currency: 'EUR',
            startDate: new Date('2023-01-01'),
            endDate: new Date('2024-01-01'),
            floatingIndex: 'ESTR',
            fixedRate: 2,
            floatingRate: 3
        };
        
        const result = service.calculate(swap, 1);

        expect(result).toBeGreaterThan(0);
    });

    it('should calculate a negative NPV for Receive Fixed', () => {
        const swap: Swap = {
            id: '2',
            direction: 'Receive Fixed',
            notional: 1_000_000,
            currency: 'EUR',
            startDate: new Date('2023-01-01'),
            endDate: new Date('2024-01-01'),
            floatingIndex: 'ESTR',
            fixedRate: 2,
            floatingRate: 3
        };

        const result = service.calculate(swap, 1);

        expect(result).toBeLessThan(0);
    });

});