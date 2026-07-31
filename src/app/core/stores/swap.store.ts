import { patchState, signalStore, withMethods, withState } from "@ngrx/signals";
import { Swap } from "../models/swap.model";

type swapState = {
    swaps: Swap[];
}

export const SwapStore = signalStore(
    { providedIn: 'root' },

    withState<swapState>({
        swaps: []
    }),

    withMethods((store) => ({
        addSwap(swap: Swap) {
            patchState(store, { swaps: [...store.swaps(), swap].slice(-5) });
        }
    }))
);
