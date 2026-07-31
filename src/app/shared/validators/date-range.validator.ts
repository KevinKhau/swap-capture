import {
    AbstractControl,
    ValidationErrors,
    ValidatorFn
} from '@angular/forms';

export const dateRangeValidator: ValidatorFn = (
    control: AbstractControl
): ValidationErrors | null => {
    const startDate = control.get('startDate')?.value;
    const endDate = control.get('endDate')?.value;
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (start >= end) {
        return { invalidDateRange: true };
    }
    
    const today = new Date();
    if (start < today) {
        return { startDateInPast: true };
    }
    
    return null;
};
