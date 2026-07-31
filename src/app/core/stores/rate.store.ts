import { signalStore, withState, withMethods, withHooks} from '@ngrx/signals';
import { patchState } from '@ngrx/signals';
import { timer } from 'rxjs';

type RateState = {
    variableRate: number;
}

export const RateStore = signalStore(
    { providedIn: 'root' },
    
    
    withState<RateState>({
        variableRate: 2
    }),
    
    withMethods((store) => ({
        updateRate() {
            const variation = Math.random() * (0.05 + 0.05) - 0.05;
            const newRate = store.variableRate() + variation;
            patchState(store, { variableRate: newRate });
        }
    })),
    
    withHooks({
        onInit(store) {
            timer(3000, 3000).subscribe(() => {
                store.updateRate();
            });
        }
    })
);