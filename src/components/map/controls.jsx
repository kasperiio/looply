import { useEffect, useRef } from 'react';
import { useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import { LOCATE_SVG } from './icons.js';
import { requestPosition } from '../../utils/geolocate.js';

export function ClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export function DragReporter({ onMapDrag }) {
  const map = useMap();
  useMapEvents({
    dragend() {
      const center = map.getCenter();
      onMapDrag?.(center.lat, center.lng);
    },
  });
  return null;
}

export function DisableDoubleClickZoom() {
  const map = useMap();
  useEffect(() => {
    map.doubleClickZoom.disable();
  }, [map]);
  return null;
}

const FIT_PADDING = [40, 40];

export function FlyToBounds({ routePoints }) {
  const map = useMap();
  const boundsRef = useRef(null);

  useEffect(() => {
    if (!routePoints || routePoints.length <= 1) {
      boundsRef.current = null;
      return;
    }
    const bounds = L.latLngBounds(routePoints.map(([lat, lng]) => [lat, lng]));
    boundsRef.current = bounds;
    map.flyToBounds(bounds, { padding: FIT_PADDING, duration: 1.2 });
  }, [routePoints, map]);

  // The container changes size on rotation, when mobile browser chrome hides,
  // and when the sidebar switches between overlay and pinned at the md
  // breakpoint. Leaflet has to be told, and a route fitted to the old size is
  // left cropped — so refit whatever is currently on screen.
  useEffect(() => {
    if (typeof ResizeObserver === 'undefined') return undefined;

    const container = map.getContainer();
    let last = { w: container.clientWidth, h: container.clientHeight };
    let frame = null;

    const observer = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = container;
      // ResizeObserver fires once on observe; ignore that and any no-op.
      if (w === last.w && h === last.h) return;
      last = { w, h };

      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        map.invalidateSize();
        if (boundsRef.current) {
          map.fitBounds(boundsRef.current, { padding: FIT_PADDING });
        }
      });
    });

    observer.observe(container);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [map]);

  return null;
}

/**
 * One camera move when a search starts: frame everywhere a loop of this
 * length could reach, so the candidates being explored are visible as they
 * appear and the view does not have to chase them.
 */
export function FlyToSearch({ searchArea }) {
  const map = useMap();
  useEffect(() => {
    if (!searchArea) return;
    const { lat, lng, radiusKm } = searchArea;
    // toBounds extends ±size/2 each way, so the full side is the diameter.
    const bounds = L.latLng(lat, lng).toBounds(radiusKm * 2000);
    // fitBounds, not flyToBounds: the fly animation arcs out and back in,
    // which reads as a jump for a hop this short.
    map.fitBounds(bounds, { padding: FIT_PADDING, animate: true });
  }, [searchArea, map]);
  return null;
}

export function FlyToStart({ startPoint, hasRoute }) {
  const map = useMap();
  const prev = useRef(null);
  useEffect(() => {
    if (startPoint && !prev.current && !hasRoute) {
      map.flyTo([startPoint.lat, startPoint.lng], 14, { duration: 1.5 });
    }
    prev.current = startPoint;
  }, [startPoint, hasRoute, map]);
  return null;
}

/** Moves the camera to a place the user picked by name or by location. */
export function FlyToPoint({ point }) {
  const map = useMap();
  useEffect(() => {
    if (!point) return;
    map.flyTo([point.lat, point.lng], Math.max(map.getZoom(), 14), { duration: 1.2 });
  }, [point, map]);
  return null;
}

export function LocateControl({ onMapClick, onError }) {
  const map = useMap();
  useEffect(() => {
    const ctrl = L.control({ position: 'topleft' });

    ctrl.onAdd = () => {
      const container = L.DomUtil.create('div', 'leaflet-bar leaflet-control');
      const btn = L.DomUtil.create('a', '', container);
      btn.title = 'Go to my location';
      btn.setAttribute('role', 'button');
      btn.innerHTML = LOCATE_SVG;
      btn.style.cssText = `
        display:flex;align-items:center;justify-content:center;
        cursor:pointer;
      `;

      L.DomEvent.disableClickPropagation(btn);
      L.DomEvent.on(btn, 'click', () => {
        // Shared with the empty state's prompt, so both report a denied or
        // timed-out permission the same way instead of failing silently.
        requestPosition()
          .then(({ lat, lng }) => {
            map.flyTo([lat, lng], 15, { duration: 1.2 });
            onMapClick(lat, lng);
          })
          .catch((err) => onError?.(err.message));
      });

      return container;
    };

    ctrl.addTo(map);
    return () => ctrl.remove();
  }, [map, onMapClick, onError]);

  return null;
}
