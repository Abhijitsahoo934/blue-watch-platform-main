import React, { useEffect, useRef } from 'react';
import { MapMarker } from '@/types';
import { Button } from '@/components/ui/enhanced-button';
import { Badge } from '@/components/ui/badge-enhanced';
import { MapPin, Layers, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

interface MapViewProps {
  markers: MapMarker[];
  center?: { lat: number; lng: number };
  zoom?: number;
  className?: string;
  onMarkerClick?: (marker: MapMarker) => void;
}

const MapView: React.FC<MapViewProps> = ({
  markers,
  center = { lat: 13.0827, lng: 80.2707 }, // Chennai default
  zoom = 8,
  className = '',
  onMarkerClick
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [selectedMarker, setSelectedMarker] = React.useState<MapMarker | null>(null);
  const [mapCenter, setMapCenter] = React.useState(center);
  const [mapZoom, setMapZoom] = React.useState(zoom);

  const getMarkerColor = (marker: MapMarker) => {
    switch (marker.type) {
      case 'hazard':
        return marker.severity === 'high' ? 'bg-danger' : 
               marker.severity === 'medium' ? 'bg-warning' : 'bg-success';
      case 'help':
        return 'bg-primary';
      case 'resource':
        return 'bg-accent';
      case 'alert':
        return 'bg-secondary';
      default:
        return 'bg-muted';
    }
  };

  const getMarkerIcon = (marker: MapMarker) => {
    switch (marker.type) {
      case 'hazard':
        return '⚠️';
      case 'help':
        return '🆘';
      case 'resource':
        return '📦';
      case 'alert':
        return '📢';
      default:
        return '📍';
    }
  };

  const handleMarkerClick = (marker: MapMarker) => {
    setSelectedMarker(marker);
    onMarkerClick?.(marker);
  };

  const zoomIn = () => setMapZoom(prev => Math.min(prev + 1, 18));
  const zoomOut = () => setMapZoom(prev => Math.max(prev - 1, 1));
  const resetView = () => {
    setMapCenter(center);
    setMapZoom(zoom);
  };

  return (
    <div className={`relative w-full h-96 rounded-lg overflow-hidden bg-gradient-surface border ${className}`}>
      {/* Map Container - Simulated Map */}
      <div 
        ref={mapRef}
        className="w-full h-full bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 relative overflow-hidden"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 40% 80%, rgba(120, 200, 255, 0.3) 0%, transparent 50%)
          `
        }}
      >
        {/* Coastline representation */}
        <div className="absolute inset-0">
          <svg className="w-full h-full" viewBox="0 0 400 300">
            {/* Indian coastline approximate */}
            <path
              d="M50 50 Q100 80 150 60 T250 70 Q300 90 350 100 L350 250 Q300 240 250 230 T150 240 Q100 250 50 250 Z"
              fill="rgba(34, 197, 94, 0.2)"
              stroke="rgba(34, 197, 94, 0.4)"
              strokeWidth="2"
            />
            <path
              d="M60 80 Q120 100 180 90 T280 100 Q320 110 360 120"
              fill="none"
              stroke="rgba(59, 130, 246, 0.6)"
              strokeWidth="3"
            />
          </svg>
        </div>

        {/* Markers */}
        {markers.map((marker) => {
          // Convert lat/lng to screen coordinates (simplified)
          const x = ((marker.position.longitude - 70) / 20) * 400;
          const y = ((20 - marker.position.latitude) / 15) * 300;
          
          return (
            <div
              key={marker.id}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer hover:scale-110 transition-all duration-200 ${getMarkerColor(marker)} rounded-full w-8 h-8 flex items-center justify-center shadow-lg pulse-glow`}
              style={{ left: `${x}px`, top: `${y}px` }}
              onClick={() => handleMarkerClick(marker)}
            >
              <span className="text-sm">{getMarkerIcon(marker)}</span>
            </div>
          );
        })}

        {/* Map Controls */}
        <div className="absolute top-4 right-4 flex flex-col space-y-2">
          <Button variant="glass" size="icon" onClick={zoomIn}>
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="glass" size="icon" onClick={zoomOut}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button variant="glass" size="icon" onClick={resetView}>
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button variant="glass" size="icon">
            <Layers className="h-4 w-4" />
          </Button>
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 space-y-2">
          <h4 className="text-sm font-semibold">Legend</h4>
          <div className="space-y-1 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-danger rounded-full"></div>
              <span>High Risk Hazard</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded-full"></div>
              <span>Medium Risk</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span>Help Request</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <span>Resource Available</span>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Marker Info */}
      {selectedMarker && (
        <div className="absolute top-4 left-4 bg-background/95 backdrop-blur-sm rounded-lg p-4 max-w-sm shadow-lg">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <Badge variant={selectedMarker.severity === 'high' ? 'danger' : 'warning'} size="sm">
                  {selectedMarker.severity}
                </Badge>
                <Badge variant="glass" size="sm" className="capitalize">
                  {selectedMarker.type}
                </Badge>
              </div>
              <h3 className="font-semibold text-sm">{selectedMarker.title}</h3>
              <p className="text-xs text-muted-foreground mt-1">{selectedMarker.description}</p>
              <p className="text-xs text-muted-foreground mt-2">
                📍 {selectedMarker.position.address}
              </p>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-6 w-6"
              onClick={() => setSelectedMarker(null)}
            >
              ×
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapView;