import type { Map as MapLibre } from "maplibre-gl";

// Transit lines must sit above the 3D buildings (base map, McGill, meetup and dark-mode
// extrusions are added at different times), or tall buildings hide them. Bottom to top:
const TRANSIT_LAYERS = [
  "bus-all-routes", "bus-all-hover", "bus-all-hit", "transit-metro-lines", "bus-routes", "bus-routes-hit", "transit-metro-stations",
  "transit-bixi", "bus-all-labels", "bus-route-labels", "bus-positions", "bus-labels",
];

/** Moves the transit layers that exist to the top of the map, in order. Cheap; safe to call often. */
export function raiseTransitLayers(map: MapLibre) {
  for (const id of TRANSIT_LAYERS) if (map.getLayer(id)) map.moveLayer(id);
}

/** Raises now and again once the map settles, after other modules have added their layers. */
export function keepTransitOnTop(map: MapLibre) {
  raiseTransitLayers(map);
  map.once("idle", () => raiseTransitLayers(map));
}
