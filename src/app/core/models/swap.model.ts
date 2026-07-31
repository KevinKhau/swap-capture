export type SwapDirection = 'Pay Fixed' | 'Receive Fixed';
export type Currency = 'EUR' | 'USD';
export type FloatingIndex = 'ESTR' | 'EURIBOR6M' | 'SOFR';

export interface Swap {
    id: string;
    direction: SwapDirection;
    notional: number;
    currency: Currency;
    startDate: Date;
    endDate: Date;
    fixedRate: number;
    floatingIndex: FloatingIndex;
    floatingRate: number;
}
