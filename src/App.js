import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  MapContainer, 
  TileLayer, 
  Marker, 
  Popup, 
  Polyline, 
  useMap, 
  useMapEvents 
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './App.css';

// Material-UI imports
import {
  Box,
  Paper,
  TextField,
  Typography,
  Button,
  IconButton,
  Card,
  CardMedia,
  CardContent,
  Divider,
  Rating,
  Chip,
  Select,
  MenuItem,
  InputAdornment,
  Tabs,
  Tab,
  Tooltip,
  CircularProgress,
  Alert,
  Snackbar,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Avatar,
  ListItemButton,
  useTheme,
  useMediaQuery
} from '@mui/material';

// Icon imports
import SearchIcon from '@mui/icons-material/Search';
import DirectionsIcon from '@mui/icons-material/Directions';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import ClearIcon from '@mui/icons-material/Clear';
import StarIcon from '@mui/icons-material/Star';
import PhoneIcon from '@mui/icons-material/Phone';
import LanguageIcon from '@mui/icons-material/Language';
import SwapVertIcon from '@mui/icons-material/SwapVert';
import DirectionsWalkIcon from '@mui/icons-material/DirectionsWalk';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import NavigationIcon from '@mui/icons-material/Navigation';
import PlaceIcon from '@mui/icons-material/Place';
import MapIcon from '@mui/icons-material/Map';
import PinDropIcon from '@mui/icons-material/PinDrop';
import CategoryIcon from '@mui/icons-material/Category';
import TurnRightIcon from '@mui/icons-material/TurnRight';
import TurnLeftIcon from '@mui/icons-material/TurnLeft';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ExploreIcon from '@mui/icons-material/Explore';

import { seededPOIs, poiCategories } from './data/poiData';

// Circular category colors
const getCategoryColor = (category) => {
  switch (category) {
    case 'Landmark': return '#f44336'; // Red
    case 'Park': return '#4caf50'; // Green
    case 'Museum': return '#9c27b0'; // Purple
    case 'Cafe': return '#ff9800'; // Orange
    case 'Transport': return '#00bcd4'; // Cyan
    case 'User': return '#1a73e8'; // Modern blue
    case 'Pin': return '#607d8b'; // Slate gray for clicked pin
    default: return '#2196f3';
  }
};

// Circular category emojis
const getCategoryEmoji = (category) => {
  switch (category) {
    case 'Landmark': return '🏛️';
    case 'Park': return '🌳';
    case 'Museum': return '🎨';
    case 'Cafe': return '☕';
    case 'Transport': return '🚇';
    case 'User': return '👤';
    case 'Pin': return '📍';
    default: return '📍';
  }
};

// Generates beautiful custom Leaflet DivIcons matching category styling & avoids webpack asset errors
const createCustomIcon = (category, isSelected = false) => {
  const color = getCategoryColor(category);
  const emoji = getCategoryEmoji(category);
  const size = isSelected ? 38 : 30;

  return L.divIcon({
    className: 'custom-leaflet-marker',
    html: `
      <div style="
        display: flex;
        justify-content: center;
        align-items: center;
        width: ${size}px;
        height: ${size}px;
        background-color: ${color};
        border: 2px solid white;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        box-shadow: 0 4px 10px rgba(0,0,0,0.35);
        transition: all 0.2s ease-in-out;
      ">
        <div style="
          transform: rotate(45deg);
          font-size: ${isSelected ? '16px' : '13px'};
        ">
          ${emoji}
        </div>
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size]
  });
};

// Sub-component to handle map clicks and drop custom pins on long/short clicks
const MapEventsHandler = ({ onMapClick }) => {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    }
  });
  return null;
};

// Sub-component to programmatically flying/panning the map coordinates using Leaflet API
const MapController = ({ center, zoom, bounds }) => {
  const map = useMap();
  useEffect(() => {
    if (bounds && bounds.length > 0) {
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 16, animate: true, duration: 1.2 });
    } else if (center) {
      map.setView(center, zoom || map.getZoom(), { animate: true, duration: 1 });
    }
  }, [center, zoom, bounds, map]);
  return null;
};

function App() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Main UI Tabs
  const [activeTab, setActiveTab ] = useState(0); // 0 = Explore, 1 = Route Planning

  // Location search states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPOI, setSelectedPOI] = useState(null);

  // Map state coordination
  const [mapCenter, setMapCenter] = useState([40.758896, -73.985130]); // NYC Times Square default
  const [mapZoom, setMapZoom] = useState(14);
  const [mapBounds, setMapBounds] = useState(null);

  // Dropped Pin state
  const [droppedPin, setDroppedPin] = useState(null);

  // Geolocation state
  const [userLocation, setUserLocation] = useState(null);
  const [isLocationalLoading, setIsLocationalLoading] = useState(false);

  // Routing states
  const [startPoint, setStartPoint] = useState(null); // { name, coordinates: [lat, lng] }
  const [endPoint, setEndPoint] = useState(null);
  const [travelMode, setTravelMode] = useState('driving'); // driving vs foot
  const [routeLine, setRouteLine ] = useState(null); // geojson latlngs array
  const [routeInfo, setRouteInfo] = useState(null); // distance, travel time, turns list
  const [isRoutingLoading, setIsRoutingLoading] = useState(false);

  // Notification overlays
  const [toast, setToast] = useState({ open: false, message: '', severity: 'info' });

  // Filtered POIs based on Category selection and Search textbox query
  const filteredPOIs = useMemo(() => {
    return seededPOIs.filter(poi => {
      const matchCategory = selectedCategory === 'All' || poi.category === selectedCategory;
      const matchText = poi.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        poi.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchText;
    });
  }, [searchQuery, selectedCategory]);

  // Adjust map viewport bounds dynamically when filtered set changes or on initial loading
  useEffect(() => {
    if (filteredPOIs.length > 0 && searchQuery) {
      const bounds = filteredPOIs.map(poi => poi.coordinates);
      setMapBounds(bounds);
    }
  }, [filteredPOIs, searchQuery]);

  // Trigger browser's direct GPS locator
  const handleFindMe = () => {
    if (!navigator.geolocation) {
      showToast("Geolocation is not supported by your browser.", "error");
      return;
    }

    setIsLocationalLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const coords = [latitude, longitude];
        
        setUserLocation({
          coordinates: coords,
          accuracy: accuracy.toFixed(0)
        });
        setMapCenter(coords);
        setMapZoom(16);
        setIsLocationalLoading(false);
        showToast("Location loaded successfully!", "success");
      },
      (error) => {
        console.error("Geolocation Error: ", error);
        setIsLocationalLoading(false);
        // Fallback to fake location with NYC simulation for testing purposes if denied
        const fallbackNYCGps = [40.7602, -73.9831];
        setUserLocation({
          coordinates: fallbackNYCGps,
          accuracy: "25"
        });
        setMapCenter(fallbackNYCGps);
        setMapZoom(16);
        showToast("Permission denied or unavailable. Centered on simulation marker.", "warning");
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  // Helper trigger for toast notifications
  const showToast = (message, severity = 'info') => {
    setToast({ open: true, message, severity });
  };

  // Select POI wrapper help
  const handleSelectPOI = (poi) => {
    setSelectedPOI(poi);
    setMapCenter(poi.coordinates);
    setMapZoom(16);
    setMapBounds(null);
  };

  // Drop pin by clicking direct map spot
  const handleMapClick = (latlng) => {
    const coords = [latlng.lat, latlng.lng];
    setDroppedPin({
      name: `Custom Location (${latlng.lat.toFixed(5)}, ${latlng.lng.toFixed(5)})`,
      coordinates: coords
    });
    showToast("Dropped Pin! Custom marker is ready for route calculation.", "success");
  };

  // Interchange / Swap start and end points instantly
  const handleSwapRoutePoints = () => {
    const temp = startPoint;
    setStartPoint(endPoint);
    setEndPoint(temp);
  };

  // Dynamic route rendering using public OSRM Service
  const calculateRoute = async () => {
    if (!startPoint || !endPoint) {
      showToast("Please choose both Start and Destination points.", "warning");
      return;
    }

    setIsRoutingLoading(true);
    setRouteLine(null);
    setRouteInfo(null);

    const startCoords = startPoint.coordinates;
    const endCoords = endPoint.coordinates;

    const osrmMode = travelMode === 'foot' ? 'foot' : 'driving';
    const osrmUrl = `https://router.project-osrm.org/route/v1/${osrmMode}/${startCoords[1]},${startCoords[0]};${endCoords[1]},${endCoords[0]}?overview=full&geometries=geojson&steps=true`;

    try {
      const response = await fetch(osrmUrl);
      if (!response.ok) throw new Error("OSRM routing server failure.");
      const data = await response.json();

      if (!data.routes || data.routes.length === 0) {
        throw new Error("No route found between selected points.");
      }

      const route = data.routes[0];
      const leafletCoords = route.geometry.coordinates.map(coord => [coord[1], coord[0]]);

      setRouteLine(leafletCoords);

      const turns = [];
      if (route.legs && route.legs[0].steps) {
        route.legs[0].steps.forEach((step, index) => {
          let text = step.maneuver.instruction || '';
          if (step.name && step.name !== '') {
            text += ` onto ${step.name}`;
          }
          turns.push({
            id: index,
            instruction: text,
            duration: (step.duration / 60).toFixed(1),
            distance: step.distance < 1000 ? `${step.distance.toFixed(0)} m` : `${(step.distance / 1000).toFixed(1)} km`,
            modifier: step.maneuver.modifier || ''
          });
        });
      }

      setRouteInfo({
        distance: (route.distance / 1000).toFixed(2),
        duration: Math.ceil(route.duration / 60),
        turns: turns
      });

      setMapBounds(leafletCoords);
      showToast("Interactive Route calculated successfully!", "success");
    } catch (error) {
      console.error("OSRM Route Error: ", error);
      const straightLineCoords = [startCoords, endCoords];
      setRouteLine(straightLineCoords);
      
      const earthRadiusKm = 6371;
      const dLat = (endCoords[0] - startCoords[0]) * Math.PI / 180;
      const dLon = (endCoords[1] - startCoords[1]) * Math.PI / 180;
      const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(startCoords[0] * Math.PI / 180) * Math.cos(endCoords[0] * Math.PI / 180) * 
        Math.sin(dLon/2) * Math.sin(dLon/2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
      const distanceFallback = (earthRadiusKm * c).toFixed(2);
      const durationFallback = Math.ceil(distanceFallback * (travelMode === 'foot' ? 12 : 3));

      setRouteInfo({
        distance: distanceFallback,
        duration: durationFallback,
        turns: [
          { id: 1, instruction: `Travel northeast from ${startPoint.name}`, distance: `${distanceFallback} km`, duration: `${durationFallback} min` },
          { id: 2, instruction: `Arrive safely at ${endPoint.name}`, distance: 'Destination reached', duration: '0 min' }
        ],
        isFallback: true
      });

      setMapBounds(straightLineCoords);
      showToast("Calculated straight-line baseline due to custom network connection limits.", "info");
    } finally {
      setIsRoutingLoading(false);
    }
  };

  const handleQuickRouteSetup = (poi, role) => {
    setActiveTab(1);
    if (role === 'start') {
      setStartPoint({ name: poi.name, coordinates: poi.coordinates });
    } else {
      setEndPoint({ name: poi.name, coordinates: poi.coordinates });
    }
    showToast(`Set as ${role === 'start' ? 'Starting Point' : 'Destination'}!`, "info");
  };

  const clearRouteSettings = () => {
    setRouteLine(null);
    setRouteInfo(null);
    setStartPoint(null);
    setEndPoint(null);
    showToast("Route settings cleared.", "info");
  };

  const getTurnIcon = (modifier) => {
    if (modifier.includes('right')) return <TurnRightIcon color="action" />;
    if (modifier.includes('left')) return <TurnLeftIcon color="action" />;
    return <ArrowUpwardIcon color="action" />;
  };

  return (
    <Box className="map-app-container">
      {/* SIDEBAR CONTAINER */}
      <Paper
        elevation={4}
        sx={{
          width: isMobile ? '100vw' : '420px',
          height: isMobile ? '45%' : '100%',
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          position: isMobile ? 'absolute' : 'relative',
          bottom: isMobile ? 0 : 'auto',
          borderRadius: 0,
          transition: 'all 0.3s ease',
        }}
      >
        <Box sx={{ p: 2, pb: 1, display: 'flex', alignItems: 'center', gap: 1.5, background: 'linear-gradient(135deg, #1a73e8 30%, #0d47a1 90%)', color: 'white' }}>
          <ExploreIcon sx={{ fontSize: '2rem' }} />
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 'bold', lineHeight: 1.2 }}>GeoNavigator</Typography>
            <Typography variant="caption" sx={{ opacity: 0.85, fontSize: '0.72rem' }}>Interactive Location & Route Calculation Engine</Typography>
          </Box>
        </Box>

        <Tabs 
          value={activeTab} 
          onChange={(e, val) => setActiveTab(val)} 
          variant="fullWidth"
          indicatorColor="primary"
          textColor="primary"
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab icon={<MapIcon sx={{ fontSize: '1.2rem' }} />} label="POI Explore" sx={{ minHeight: '52px', fontSize: '0.85rem' }} />
          <Tab icon={<NavigationIcon sx={{ fontSize: '1.1rem' }} />} label="Directions" sx={{ minHeight: '52px', fontSize: '0.85rem' }} />
        </Tabs>

        {/* TAB 0 - EXPLORATION TAB */}
        {activeTab === 0 && (
          <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, overflow: 'hidden' }}>
            <Box sx={{ p: 2, pb: 1.5 }}>
              <TextField
                variant="outlined"
                fullWidth
                size="small"
                placeholder="Search Points of Interest..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{ mb: 1.5, backgroundColor: 'white' }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: searchQuery && (
                    <InputAdornment position="end">
                      <IconButton size="small" onClick={() => setSearchQuery('')}>
                        <ClearIcon size="small" />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />

              <Box sx={{ display: 'flex', gap: 1, overflowX: 'auto', pb: 1, whiteSpace: 'nowrap' }} className="custom-list-scrollbar">
                {poiCategories.map((category) => {
                  const isCatSelected = selectedCategory === category;
                  return (
                    <Chip
                      key={category}
                      label={category}
                      clickable
                      onClick={() => setSelectedCategory(category)}
                      color={isCatSelected ? 'primary' : 'default'}
                      variant={isCatSelected ? 'contained' : 'outlined'}
                      size="small"
                      sx={{ 
                        fontSize: '0.72rem', 
                        fontWeight: isCatSelected ? 600 : 400,
                        backgroundColor: isCatSelected ? getCategoryColor(category) : 'transparent',
                        borderColor: isCatSelected ? 'transparent' : 'rgba(0,0,0,0.15)',
                        color: isCatSelected ? '#fff' : 'rgba(0,0,0,0.7)',
                        '&:hover': {
                          backgroundColor: isCatSelected ? getCategoryColor(category) : 'rgba(0,0,0,0.06)'
                        }
                      }}
                    />
                  );
                })}
              </Box>
            </Box>

            <Divider />

            <Box sx={{ flexGrow: 1, overflowY: 'auto' }} className="custom-list-scrollbar">
              {filteredPOIs.length === 0 ? (
                <Box sx={{ p: 4, textAlign: 'center' }}>
                  <Typography variant="body1" color="textSecondary" sx={{ mb: 1 }}>No locations found</Typography>
                  <Typography variant="body2" color="textSecondary">Try search with another text or select another category filter.</Typography>
                </Box>
              ) : (
                <List sx={{ p: 0 }}>
                  {filteredPOIs.map((poi) => {
                    const isFocus = selectedPOI && selectedPOI.id === poi.id;
                    const catColor = getCategoryColor(poi.category);
                    return (
                      <React.Fragment key={poi.id}>
                        <ListItem disablePadding>
                          <ListItemButton 
                            onClick={() => handleSelectPOI(poi)}
                            selected={isFocus}
                            sx={{
                              p: 2,
                              alignItems: 'flex-start',
                              gap: 1.5,
                              borderLeft: isFocus ? `4px solid ${catColor}` : '4px solid transparent',
                              transition: 'all 0.15s ease',
                              backgroundColor: isFocus ? 'rgba(26, 115, 232, 0.05)' : 'transparent',
                            }}
                          >
                            <Avatar sx={{ bgcolor: catColor, width: 34, height: 30, fontSize: '1rem' }}>
                              {getCategoryEmoji(poi.category)}
                            </Avatar>
                            <Box sx={{ flexGrow: 1 }}>
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>{poi.name}</Typography>
                                <Chip label={poi.category} size="small" sx={{ height: 18, fontSize: '0.65rem', bgcolor: 'rgba(0,0,0,0.05)' }} />
                              </Box>
                              
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5, mb: 0.5 }}>
                                <StarIcon sx={{ color: '#ffb400', fontSize: '0.9rem' }} />
                                <Typography variant="caption" sx={{ fontWeight: 'bold' }}>{poi.rating}</Typography>
                                <Typography variant="caption" color="textSecondary">({poi.reviews})</Typography>
                              </Box>

                              <Typography variant="caption" color="textSecondary" sx={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                {poi.description}
                              </Typography>
                            </Box>
                          </ListItemButton>
                        </ListItem>
                        <Divider />
                      </React.Fragment>
                    );
                  })}
                </List>
              )}
            </Box>

            {selectedPOI && (
              <Box sx={{ p: 2, bgcolor: '#f1f5f9', borderTop: '1px solid rgba(0,0,0,0.1)' }}>
                <Card sx={{ borderRadius: '12px', overflow: 'hidden' }}>
                  <Box position="relative">
                    <CardMedia
                      component="img"
                      height="110"
                      image={selectedPOI.image}
                      alt={selectedPOI.name}
                    />
                    <IconButton 
                      size="small" 
                      onClick={() => setSelectedPOI(null)}
                      sx={{ position: 'absolute', top: 6, right: 6, bgcolor: 'rgba(0,0,0,0.6)', color: 'white', '&:hover': { bgcolor: 'rgba(0,0,0,0.82)' } }}
                    >
                      <ClearIcon sx={{ fontSize: '1rem' }} />
                    </IconButton>
                  </Box>
                  <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      {selectedPOI.name}
                      <Chip label={selectedPOI.category} size="small" sx={{ bgcolor: getCategoryColor(selectedPOI.category), color: 'white', fontSize: '0.65rem', height: 18 }} />
                    </Typography>
                    
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Rating value={selectedPOI.rating} readOnly precision={0.1} size="small" />
                      <Typography variant="caption" sx={{ ml: 1, fontWeight: 'bold' }}>{selectedPOI.rating}</Typography>
                    </Box>

                    <Typography variant="caption" color="textSecondary" display="block" sx={{ mb: 1, fontStyle: 'italic' }}>
                      {selectedPOI.info}
                    </Typography>

                    <Divider sx={{ my: 1 }} />

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, mb: 1.5 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <PhoneIcon fontSize="inherit" color="action" />
                        <Typography variant="caption" color="textSecondary">{selectedPOI.phone || 'N/A'}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LanguageIcon fontSize="inherit" color="action" />
                        <Typography variant="caption" color="textSecondary">{selectedPOI.website || 'N/A'}</Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
                      <Button 
                        variant="contained" 
                        color="primary" 
                        size="small" 
                        startIcon={<PlaceIcon />}
                        onClick={() => handleQuickRouteSetup(selectedPOI, 'start')}
                        sx={{ fontSize: '0.72rem', py: '6px' }}
                      >
                        Start Point
                      </Button>
                      <Button 
                        variant="outlined" 
                        color="secondary" 
                        size="small" 
                        startIcon={<DirectionsIcon />}
                        onClick={() => handleQuickRouteSetup(selectedPOI, 'end')}
                        sx={{ fontSize: '0.72rem', py: '6px' }}
                      >
                        Destination
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Box>
            )}
          </Box>
        )}

        {/* TAB 1 - DIRECTIONS & ROUTE CALCULATOR */}
        {activeTab === 1 && (
          <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, overflow: 'hidden' }}>
            <Box sx={{ p: 2, bgcolor: '#f8fafc', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <Select
                    value={startPoint ? JSON.stringify(startPoint) : ''}
                    onChange={(e) => setStartPoint(e.target.value ? JSON.parse(e.target.value) : null)}
                    displayEmpty
                    size="small"
                    sx={{ backgroundColor: 'white' }}
                    renderValue={(selected) => {
                      if (!selected) {
                        return <span style={{ color: '#aaa', fontSize: '0.85rem' }}>Select Starting Point</span>;
                      }
                      const parsed = JSON.parse(selected);
                      return <strong style={{ fontSize: '0.85rem', color: '#1a73e8' }}>🟢 Start: {parsed.name}</strong>;
                    }}
                  >
                    <MenuItem value="">
                      <em>Choose Starting Point</em>
                    </MenuItem>
                    {userLocation && (
                      <MenuItem value={JSON.stringify({ name: "My Current Position", coordinates: userLocation.coordinates })}>
                        📍 My Current Position (GPS simulation)
                      </MenuItem>
                    )}
                    {droppedPin && (
                      <MenuItem value={JSON.stringify({ name: "Custom Dropped Pin", coordinates: droppedPin.coordinates })}>
                        📌 Dropped Pin (Clicked on Map)
                      </MenuItem>
                    )}
                    {seededPOIs.map(poi => (
                      <MenuItem key={`start-${poi.id}`} value={JSON.stringify({ name: poi.name, coordinates: poi.coordinates })}>
                        {getCategoryEmoji(poi.category)} {poi.name}
                      </MenuItem>
                    ))}
                  </Select>

                  <Select
                    value={endPoint ? JSON.stringify(endPoint) : ''}
                    onChange={(e) => setEndPoint(e.target.value ? JSON.parse(e.target.value) : null)}
                    displayEmpty
                    size="small"
                    sx={{ backgroundColor: 'white' }}
                    renderValue={(selected) => {
                      if (!selected) {
                        return <span style={{ color: '#aaa', fontSize: '0.85rem' }}>Select Destination Point</span>;
                      }
                      const parsed = JSON.parse(selected);
                      return <strong style={{ fontSize: '0.85rem', color: '#d32f2f' }}>🔴 End: {parsed.name}</strong>;
                    }}
                  >
                    <MenuItem value="">
                      <em>Choose Destination</em>
                    </MenuItem>
                    {droppedPin && (
                      <MenuItem value={JSON.stringify({ name: "Custom Dropped Pin", coordinates: droppedPin.coordinates })}>
                        📌 Dropped Pin (Clicked on Map)
                      </MenuItem>
                    )}
                    {seededPOIs.map(poi => (
                      <MenuItem key={`end-${poi.id}`} value={JSON.stringify({ name: poi.name, coordinates: poi.coordinates })}>
                        {getCategoryEmoji(poi.category)} {poi.name}
                      </MenuItem>
                    ))}
                  </Select>
                </Box>

                <IconButton 
                  color="primary" 
                  onClick={handleSwapRoutePoints}
                  sx={{ border: '1px solid rgba(0,0,0,0.1)', height: 42, width: 42, backgroundColor: 'white' }}
                >
                  <SwapVertIcon />
                </IconButton>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 2 }}>
                <Box sx={{ display: 'flex', gap: 0.5, p: '2.5px', bgcolor: 'rgba(0,0,0,0.05)', borderRadius: '8px' }}>
                  <IconButton 
                    size="small"
                    onClick={() => setTravelMode('driving')}
                    color={travelMode === 'driving' ? 'primary' : 'default'}
                    sx={{ 
                      bgcolor: travelMode === 'driving' ? 'white' : 'transparent',
                      borderRadius: '6px',
                      boxShadow: travelMode === 'driving' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'
                    }}
                  >
                    <DirectionsCarIcon fontSize="small" />
                  </IconButton>
                  <IconButton 
                    size="small"
                    onClick={() => setTravelMode('foot')}
                    color={travelMode === 'foot' ? 'primary' : 'default'}
                    sx={{ 
                      bgcolor: travelMode === 'foot' ? 'white' : 'transparent',
                      borderRadius: '6px',
                      boxShadow: travelMode === 'foot' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'
                    }}
                  >
                    <DirectionsWalkIcon fontSize="small" />
                  </IconButton>
                </Box>

                <Box sx={{ display: 'flex', gap: 1 }}>
                  {(startPoint || endPoint) && (
                    <Button variant="text" size="small" onClick={clearRouteSettings} color="inherit" sx={{ fontSize: '0.72rem' }}>
                      Clear
                    </Button>
                  )}
                  <Button 
                    variant="contained" 
                    color="primary" 
                    size="small"
                    disabled={isRoutingLoading}
                    onClick={calculateRoute}
                    startIcon={isRoutingLoading ? <CircularProgress size={14} color="inherit" /> : <DirectionsIcon />}
                  >
                    {isRoutingLoading ? 'Routing...' : 'Navigate'}
                  </Button>
                </Box>
              </Box>
            </Box>

            <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 2 }} className="custom-list-scrollbar">
              {!routeInfo ? (
                <Box sx={{ py: 6, px: 2, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                  <ExploreIcon color="disabled" sx={{ fontSize: '3.5rem' }} />
                  <Typography variant="body2" color="textSecondary" align="center">
                    Select starting location and end target destination to start planning real interactive directions.
                  </Typography>
                  <Alert severity="info" sx={{ fontSize: '0.72rem', maxWidth: '300px' }}>
                    Tip: You can also tap anywhere on the map to set a <strong>Custom Dropped Pin</strong> as route destination!
                  </Alert>
                </Box>
              ) : (
                <Box>
                  <Paper variant="outlined" sx={{ p: 2, mb: 2, bgcolor: '#f0fdf4', borderColor: '#bbf7d0', borderRadius: '10px' }}>
                    <Typography variant="overline" color="textSecondary" sx={{ fontWeight: 'bold' }}>Computed Route Detail</Typography>
                    <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, mt: 0.5 }}>
                      <Box>
                        <Typography variant="caption" color="textSecondary">Total distance</Typography>
                        <Typography variant="h5" color="success.main" sx={{ fontWeight: 'bold' }}>{routeInfo.distance} km</Typography>
                      </Box>
                      <Box>
                        <Typography variant="caption" color="textSecondary">Estimated time</Typography>
                        <Typography variant="h5" color="success.main" sx={{ fontWeight: 'bold' }}>{routeInfo.duration} min</Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1.5 }}>
                      <Chip 
                        size="small" 
                        label={travelMode === 'driving' ? "Driving Route" : "Walking Trail"} 
                        icon={travelMode === 'driving' ? <DirectionsCarIcon /> : <DirectionsWalkIcon />} 
                        sx={{ fontSize: '0.7rem' }} 
                      />
                      {routeInfo.isFallback && (
                        <Chip size="small" label="Geodesic Line" color="warning" variant="outlined" sx={{ fontSize: '0.7rem' }} />
                      )}
                    </Box>
                  </Paper>

                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <NavigationIcon sx={{ fontSize: '1rem', color: 'primary.main' }} /> Step-by-Step Guidance
                  </Typography>
                  
                  <List dense sx={{ p: 0 }}>
                    {routeInfo.turns.map((step, idx) => {
                      const isLastStep = idx === routeInfo.turns.length - 1;
                      return (
                        <ListItem key={step.id} sx={{ p: 0, mb: 1, alignItems: 'center' }}>
                          <ListItemIcon sx={{ minWidth: '32px' }}>
                            {isLastStep ? <PlaceIcon color="error" /> : getTurnIcon(step.modifier)}
                          </ListItemIcon>
                          <ListItemText 
                            primary={<Typography variant="body2" sx={{ fontSize: '0.8rem', fontWeight: 500 }}>{step.instruction}</Typography>}
                            secondary={!isLastStep && <span style={{ fontSize: '0.7rem', color: 'rgba(0,0,0,0.5)' }}>({step.distance} • {step.duration} min)</span>}
                          />
                        </ListItem>
                      );
                    })}
                  </List>
                </Box>
              )}
            </Box>
          </Box>
        )}
      </Paper>

      {/* INTERACTIVE MAP COMPONENT CONTAINER */}
      <Box sx={{ flexGrow: 1, height: '100%', position: 'relative' }}>
        <MapContainer 
          center={mapCenter} 
          zoom={mapZoom} 
          zoomControl={false}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapEventsHandler onMapClick={handleMapClick} />
          <MapController center={mapCenter} zoom={mapZoom} bounds={mapBounds} />

          {filteredPOIs.map((poi) => {
            const isSelected = selectedPOI && selectedPOI.id === poi.id;
            return (
              <Marker 
                key={poi.id} 
                position={poi.coordinates} 
                icon={createCustomIcon(poi.category, isSelected)}
                eventHandlers={{
                  click: () => {
                    setSelectedPOI(poi);
                    setMapCenter(poi.coordinates);
                  }
                }}
              >
                <Popup className="custom-popup">
                  <Box>
                    <img 
                      src={poi.image} 
                      alt={poi.name} 
                      style={{ width: '100%', height: '100px', objectFit: 'cover' }} 
                    />
                    <Box sx={{ p: 1.5 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 0.5 }}>{poi.name}</Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                        <StarIcon sx={{ color: '#ffb400', fontSize: '0.85rem' }} />
                        <Typography variant="caption" sx={{ fontWeight: 'bold' }}>{poi.rating}</Typography>
                        <Typography variant="caption" color="textSecondary" sx={{ ml: 0.5 }}>• {poi.category}</Typography>
                      </Box>
                      <Typography variant="caption" color="textSecondary" display="block" sx={{ mb: 1 }}>
                        {poi.description}
                      </Typography>
                      
                      <Divider sx={{ my: 1 }} />
                      
                      <Box sx={{ display: 'flex', gap: 0.5 }}>
                        <Button 
                          variant="contained" 
                          size="small" 
                          sx={{ fontSize: '0.62rem', py: '3px', flexGrow: 1 }}
                          onClick={() => handleQuickRouteSetup(poi, 'start')}
                        >
                          Start Point
                        </Button>
                        <Button 
                          variant="outlined" 
                          size="small" 
                          sx={{ fontSize: '0.62rem', py: '3px', flexGrow: 1 }}
                          onClick={() => handleQuickRouteSetup(poi, 'end')}
                        >
                          Destination
                        </Button>
                      </Box>
                    </Box>
                  </Box>
                </Popup>
              </Marker>
            );
          })}

          {userLocation && (
            <Marker 
              position={userLocation.coordinates} 
              icon={createCustomIcon('User', true)}
            >
              <Popup>
                <Box sx={{ p: 1, textAlign: 'center' }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>You are here</Typography>
                  <Typography variant="caption" color="textSecondary" display="block">GPS Accuracy: ±{userLocation.accuracy}m</Typography>
                  <Button 
                    variant="outlined" 
                    size="small" 
                    startIcon={<PlaceIcon />}
                    sx={{ mt: 1, fontSize: '0.65rem' }}
                    onClick={() => {
                      setStartPoint({ name: "My Current Position", coordinates: userLocation.coordinates });
                      showToast("Set your live GPS locator as start endpoint!", "success");
                    }}
                  >
                    Use as Start Point
                  </Button>
                </Box>
              </Popup>
            </Marker>
          )}

          {droppedPin && (
            <Marker 
              position={droppedPin.coordinates} 
              icon={createCustomIcon('Pin', true)}
            >
              <Popup>
                <Box sx={{ p: 1 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <PinDropIcon color="secondary" fontSize="small" /> Dropped Pin
                  </Typography>
                  <Typography variant="caption" color="textSecondary" display="block" sx={{ mb: 1 }}>
                    ({droppedPin.coordinates[0].toFixed(5)}, {droppedPin.coordinates[1].toFixed(5)})
                  </Typography>
                  
                  <Divider sx={{ my: 1 }} />
                  
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <Button 
                      variant="contained" 
                      size="small" 
                      sx={{ fontSize: '0.62rem', py: '3.5px', flexGrow: 1 }}
                      onClick={() => {
                        setStartPoint({ name: "Dropped Pin", coordinates: droppedPin.coordinates });
                        showToast("Start point set directly!", "info");
                      }}
                    >
                      Start here
                    </Button>
                    <Button 
                      variant="outlined" 
                      size="small" 
                      sx={{ fontSize: '0.62rem', py: '3.5px', flexGrow: 1 }}
                      onClick={() => {
                        setEndPoint({ name: "Dropped Pin", coordinates: droppedPin.coordinates });
                        showToast("Destination point set directly!", "info");
                      }}
                    >
                      End here
                    </Button>
                  </Box>
                </Box>
              </Popup>
            </Marker>
          )}

          {routeLine && (
            <Polyline 
              positions={routeLine} 
              pathOptions={{
                color: travelMode === 'foot' ? '#e91e63' : '#1a73e8',
                weight: 6,
                opacity: 0.85,
                lineJoin: 'round',
                dashArray: travelMode === 'foot' ? '6, 12' : null,
                className: 'route-line'
              }} 
            />
          )}
        </MapContainer>
        
        <Tooltip title="Locate My Position" placement="left">
          <IconButton
            size="large"
            onClick={handleFindMe}
            disabled={isLocationalLoading}
            sx={{
              position: 'absolute',
              top: 20,
              right: 20,
              zIndex: 1000,
              backgroundColor: 'white',
              boxShadow: '0 4px 10px rgba(0,0,0,0.22)',
              color: '#1a73e8',
              '&:hover': {
                backgroundColor: '#f8fafc',
                transform: 'scale(1.05)'
              },
              transition: 'all 0.15s ease'
            }}
          >
            {isLocationalLoading ? <CircularProgress size={24} color="inherit" /> : <MyLocationIcon />}
          </IconButton>
        </Tooltip>

        <Paper
          variant="elevation"
          elevation={3}
          sx={{
            position: 'absolute',
            bottom: 20,
            right: 20,
            zIndex: 1000,
            px: 2,
            py: 1,
            pointerEvents: 'none',
            borderRadius: '25px',
            bgcolor: 'rgba(255,255,255,0.92)',
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}
        >
          <PinDropIcon color="action" sx={{ fontSize: '1rem' }} />
          <Typography sx={{ fontSize: '0.72rem', fontWeight: 500, color: 'text.secondary' }}>
            Click anywhere on the map to drop custom waypoint pins
          </Typography>
        </Paper>
      </Box>

      <Snackbar 
        open={toast.open} 
        autoHideDuration={4000} 
        onClose={() => setToast(prev => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={() => setToast(prev => ({ ...prev, open: false }))} 
          severity={toast.severity} 
          sx={{ width: '100%', borderRadius: '8px' }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default App;
