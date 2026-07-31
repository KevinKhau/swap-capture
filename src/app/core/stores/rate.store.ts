import { signalStore, withState} from '@ngrx/signals';
import { patchState } from '@ngrx/signals';

type RateState = {
    variableRate: number;
}

export const RateStore = signalStore<RateState>(
    { providedIn: 'root' },
    
    
    withState<RateState>({
        variableRate: 2
    }),
);