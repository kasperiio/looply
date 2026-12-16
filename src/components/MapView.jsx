import { useMemo } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import {
  ClickHandler,
  DragReporter,
  DisableDoubleClickZoom,
  FlyToBounds,
  FlyToSearch,
  FlyToPoint,
  FlyToStart,
  LocateControl,
} from './map/controls.jsx';
import RouteLayers from './map/RouteLayers.jsx';
import { PALETTES } from '../constants/theme.js';

// CARTO basemaps require an API key since 2026 — without one the tiles are
// served with an "API KEY REQUIRED" watermark. Key is free: carto.com/basemaps/apikey
const CARTO_KEY = import.meta.env.VITE_CARTO_KEY;
// Dark Matter and Positron: the two quiet CARTO styles, so the route stays
// the loudest thing on the map in either theme.
const tileUrl = (theme) =>
  `https://basemaps.cartocdn.com/rastertiles/${theme === 'light' ? 'light_all' : 'dark_all'}/{z}/{x}/{y}{r}.png${
    CARTO_KEY ? `?key=${CARTO_KEY}` : ''
  }`;

export default function MapView({
  startPoint,
  routePoints,
  segments,
  waypoints = [],
  previews = [],
  searchArea = null,
  focusPoint = null,
  palette,
  hoverPoint,
  onMapClick,
  onMapDrag,
  onWaypointDrag,
  onRouteDoubleClick,
  onLocateError,
}) {
  const hasRoute = routePoints && routePoints.length > 1;

  // Memoized: hovering the elevation chart re-renders the map many times a
  // second, and the direction arrows derived from this are not free.
  const drawSegments = useMemo(
    () =>
      segments && segments.length > 0
        ? segments
        : hasRoute
          ? [{ points: routePoints, surface: 'paved' }]
          : [],
    [segments, routePoints, hasRoute]
  );

  return (
    <MapContainer
      center={[20, 0]}
      zoom={3}
      style={{ height: '100%', width: '100%' }}
      zoomControl
      attributionControl
      doubleClickZoom={false}
    >
      <TileLayer
        // keyed so Leaflet swaps the layer; it ignores a changed url prop
        key={palette.canvas}
        url={tileUrl(palette === PALETTES.light ? 'light' : 'dark')}
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
        maxZoom={20}
      />

      <ClickHandler onMapClick={onMapClick} />
      <DragReporter onMapDrag={onMapDrag} />
      <DisableDoubleClickZoom />
      <FlyToBounds routePoints={routePoints} />
      <FlyToSearch searchArea={searchArea} />
      <FlyToStart startPoint={startPoint} hasRoute={hasRoute} />
      <FlyToPoint point={focusPoint} />
      <LocateControl onMapClick={onMapClick} onError={onLocateError} />

      <RouteLayers
        drawSegments={drawSegments}
        previews={previews}
        waypoints={waypoints}
        hoverPoint={hoverPoint}
        startPoint={startPoint}
        palette={palette}
        onWaypointDrag={onWaypointDrag}
        onRouteDoubleClick={onRouteDoubleClick}
      />
    </MapContainer>
  );
}
