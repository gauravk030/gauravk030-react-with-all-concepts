import { useRef, useEffect } from 'react';
import MapWidget from './MapWidget';
import './style.css'

type MapProps = {
    zoomLevel:number
}

export default function Map({ zoomLevel }:MapProps) {
  const containerRef = useRef(null);
  const mapRef = useRef<any>(null);

  useEffect(() => {
    if (mapRef.current === null) {
        mapRef.current = MapWidget(containerRef.current);
    }

    const map = mapRef.current;
    map.setZoom(zoomLevel,map);
  }, [zoomLevel]);

  return (
    <div
      style={{ width: 200, height: 200 }}
      ref={containerRef}
    />
  );
}
