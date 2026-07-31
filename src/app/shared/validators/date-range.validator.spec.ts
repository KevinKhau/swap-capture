import { FormControl, FormGroup } from "@angular/forms";
import { dateRangeValidator } from "./date-range.validator";

describe('dateRangeValidator', () => {
    it('should return an error when start date is after end date', () => {
        const form = new FormGroup({
            startDate: new FormControl('2027-01-01'),
            endDate: new FormControl('2026-01-01')
        });

        const result = dateRangeValidator(form);
        expect(result).toEqual({ invalidDateRange: true });
    });
    
    it('should return an error when start date is in the past', () => {
        const pastDate = new Date();
        pastDate.setFullYear(pastDate.getFullYear() - 1);

        const form = new FormGroup({
            startDate: new FormControl(pastDate),
            endDate: new FormControl('2026-01-01')
        });

        const result = dateRangeValidator(form);
        expect(result).toEqual({ startDateInPast: true });
    });
    
});