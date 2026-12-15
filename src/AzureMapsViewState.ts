import { useObservedMapViewState } from '@mapconductor/js-sdk-vue/internal';
import {
  AzureMapsViewState,
  type AzureMapsViewStateInterface,
  type AzureMapsViewStateParams,
} from '@mapconductor/js-for-azuremaps';

/**
 * Creates the view state for a `<AzureMapsMapView>`. The Vue counterpart of
 * react-for-azuremaps's `useAzureMapsViewState`: call it once in `setup()`.
 *
 * The state is a plain object on purpose. Keep it out of `ref()` /
 * `reactive()` (a deep proxy would wrap the map controller it holds).
 * `state.cameraPosition`, `state.mapDesignType` and `state.uiSettings` are
 * reactive reads all the same: a template that reads one follows the map.
 */
export function useAzureMapsViewState(params: AzureMapsViewStateParams = {}): AzureMapsViewStateInterface {
  return useObservedMapViewState(new AzureMapsViewState(params));
}
