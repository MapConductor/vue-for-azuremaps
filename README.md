# @mapconductor/vue-for-azuremaps

Azure Maps provider for the MapConductor Vue SDK. The map logic is
`@mapconductor/js-for-azuremaps`; this package adds `<AzureMapsMapView>` and `useAzureMapsViewState()`.

```vue
<script setup lang="ts">
import { createGeoPoint, createMapCameraPosition } from '@mapconductor/js-sdk-core';
import { Marker } from '@mapconductor/js-sdk-vue';
import { AzureMapsDesign, AzureMapsMapView, useAzureMapsViewState } from '@mapconductor/vue-for-azuremaps';
import '@mapconductor/vue-for-azuremaps/style.css';

const center = createGeoPoint({ latitude: 35.681, longitude: 139.767 });
const state = useAzureMapsViewState({
  subscriptionKey: import.meta.env.VITE_AZURE_MAPS_KEY,
  mapDesignType: AzureMapsDesign.Road,
  cameraPosition: createMapCameraPosition({ position: center, zoom: 12 }),
});
</script>

<template>
  <AzureMapsMapView :state="state" style="height: 400px" @map-loaded="() => console.log('ready')">
    <Marker :position="center" />
  </AzureMapsMapView>
</template>
```

Same props as react-for-azuremaps's `AzureMapsMapView`, except: `class` / `style`
go on the outer element (no `className` / `containerStyle`), callbacks can be
written as `@map-click`, `@camera-move-end`, ..., and the children are the
default slot. A full example is in `../examples/basic` (`?provider=azuremaps`).
