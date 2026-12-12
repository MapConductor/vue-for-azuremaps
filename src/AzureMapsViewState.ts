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
 * `reactive()` (a deep proxy would wrap the map controller it holds); to
 * follow the camera, use `@camera-move-end` or read `state.cameraPosition`
 * in a handler.
 */
export function useAzureMapsViewState(params: AzureMapsViewStateParams = {}): AzureMapsViewStateInterface {
  return new AzureMapsViewState(params);
}
