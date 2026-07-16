import React, { useState, useEffect, useRef } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
  useMapEvents,
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// MUI Imports
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Chip,
  Card,
  CardContent,
  CardMedia,
  Button,
  Rating,
  Tabs,
  Tab,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Avatar,
  CircularProgress,
  Snackbar,
  Alert,
  Tooltip,
} from '@mui/material';

// MUI Icons
import SearchIcon from '@mui/icons-material/Search';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import NavigationIcon from '@mui/icons-material/Navigation';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import ParkIcon from '@mui/icons-material/Park';
import LocalCafeIcon from '@mui/icons-material/LocalCafe';
import HotelIcon from '@mui/icons-material/Hotel';
import TheaterComedyIcon from '@mui/icons-material/TheaterComedy';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import DirectionsIcon from '@mui/icons-material/Directions';
import DriveEtaIcon from '@mui/icons-material/DriveEta';
import DirectionsWalkIcon from '@mui/icons-material/DirectionsWalk';
import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
import ClearIcon from '@mui/icons-material/Clear';
import AddLocationAltIcon from '@mui/icons-material/AddLocationAlt';
import MapIcon from '@mui/icons-material/Map';
import CloseIcon from '@mui/icons-material/Close';

// Predefined Points of Interest in San Francisco
const INITIAL_POIS = [
  {
    id: 'poi-1',
    name: 'SF Ferry Building',
    category: 'attraction',
    lat: 37.7955,
    lng: -122.3937,
    rating: 4.7,
    reviews: 1450,
    address: '1 Ferry Building, San Francisco, CA 94111',
    phone: '(415) 983-8000',
    description: 'A bustling marketplace offering regional artisan foods, restaurants, and a weekly farmer\'s market, housed in a historic 1898 ferry terminal.',
    image: 'https://images.unsplash.com/photo-1541464522988-31b420f688b9?auto=format&fit=crop&w=600&q=80',
    color: '#e65100', // orange
  },
  {
    id: 'poi-2',
    name: 'Golden Gate Park',
    category: 'park',
    lat: 37.7694,
    lng: -122.4862,
    rating: 4.8,
    reviews: 3220,
    address: 'Golden Gate Park, San Francisco, CA',
    phone: '(415) 831-2700',
    description: 'Enormous green space featuring beautiful gardens, museums, lakes, trails, and a herd of live American bison.',
    image: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?auto=format&fit=crop&w=600&q=80',
    color: '#2e7d32', // green
  },
  {
    id: 'poi-3',
    name: 'Coit Tower',
    category: 'attraction',
    lat: 37.8024,
    lng: -122.4058,
    rating: 4.6,
    reviews: 980,
    address: '180 Montgomery St, San Francisco, CA 94133',
    phone: '(415) 249-0995',
    description: 'Stately Art Deco tower offering 360-degree views of the city & bay, decorated with beautiful historical murals.',
    image: 'https://images.unsplash.com/photo-1601134467661-3d775b999c8b?auto=format&fit=crop&w=600&q=80',
    color: '#e65100', // orange
  },
  {
    id: 'poi-4',
    name: 'Blue Bottle Coffee - Hayes Valley',
    category: 'coffee',
    lat: 37.7762,
    lng: -122.4231,
    rating: 4.5,
    reviews: 620,
    address: '315 Linden St, San Francisco, CA 94102',
    phone: '(510) 653-3394',
    description: 'Trendy, minimalist local coffee chain brewing custom single-origin, pour-over coffee in a cool shipping container setting.',
    image: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=600&q=80',
    color: '#8d6e63', // brown
  },
  {
    id: 'poi-5',
    name: 'Restaurant Gary Danko',
    category: 'restaurant',
    lat: 37.8058,
    lng: -122.4206,
    rating: 4.9,
    reviews: 1150,
    address: '800 North Point St, San Francisco, CA 94109',
    phone: '(415) 749-2060',
    description: 'Iconic Michelin-rated fine dining landmark serving luxurious French-Californian tasting menus in a dramatic, elegant setting.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
    color: '#c2185b', // pink/red
  },
  {
    id: 'poi-6',
    name: 'The Westin St. Francis',
    category: 'hotel',
    lat: 37.7879,
    lng: -122.4084,
    rating: 4.4,
    reviews: 2100,
    address: '335 Powell St, San Francisco, CA 94102',
    phone: '(415) 397-7000',
    description: 'Established in 1904, this monumental Union Square hotel features beautiful grand European decor, fine dining, and historical legacy.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
    color: '#673ab7', // purple
  },
  {
    id: 'poi-7',
    name: 'Lombard Street (Crooked Street)',
    category: 'attraction',
    lat: 37.8021,
    lng: -122.4187,
    rating: 4.6,
    reviews: 5800,
    address: 'Lombard St, San Francisco, CA 94133',
    phone: '(415) 831-2700',
    description: 'Famous structural marvel of 8 hairpin turns descending down Russian Hill, trimmed with beautiful floral arrangements.',
    image: 'https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=600&q=80',
    color: '#e65100', // orange
  },
];

// Map Icon generator helper based on POI category
const getCategoryIcon = (category) => {
  switch (category) {
    case 'restaurant': return <RestaurantIcon sx={{ color: '#fff' }} />;
    case 'park': return <ParkIcon sx={{ color: '#fff' }} />;
    case 'coffee': return <LocalCafeIcon sx={{ color: '#fff' }} />;
    case 'hotel': return <HotelIcon sx={{ color: '#fff' }} />;
    case 'attraction': return <TheaterComedyIcon sx={{ color: '#fff' }} />;
    default: return <LocationOnIcon sx={{ color: '#fff' }} />;
  }
};

const getCategoryColor = (category) => {
  switch (category) {
    case 'restaurant': return '#c2185b';
    case 'park': return '#2e7d32';
    case 'coffee': return '#8d6e63';
    case 'hotel': return '#673ab7';
    case 'attraction': return '#e65100';
    default: return '#1976d2';
  }
};

// Generates an HTML custom divIcon for Leaflet
const createCustomMarker = (category, isSelected = false) => {
  const color = isSelected ? '#d50000' : getCategoryColor(category);
  const mSize = isSelected ? '46px' : '38px';
  const iconHtml = `
    <div style="
      background-color: ${color};
      width: ${mSize};
      height: ${mSize};
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      display: flex;
      align-items: center;
      justify-content: center;
      border: 3px solid #ffffff;
      box-shadow: 0px 4px 10px rgba(0,0,0,0.4);
      transition: all 0.3s ease;
      cursor: pointer;
    ">
      <div style="
        transform: rotate(45deg);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 18px;
      ">
        ${category === 'restaurant' ? '🍔' :
          category === 'park' ? '🌲' :
          category === 'coffee' ? '☕' :
          category === 'hotel' ? '🏨' :
          category === 'attraction' ? '🎡' : '📍'}
      </div>
    </div>
  `;

  return L.divIcon({
    html: iconHtml,
    className: 'custom-leaflet-marker',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -40]
  });
};

// Custom component to dynamically reposition map based on selected coordinates
const MapController = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, zoom || 15, {
        animate: true,
        duration: 2.0,
      });
    }
  }, [center, zoom, map]);
  return null;
};

// Custom component to listen for manual map clicks and double clicks to place custom points
const MapEventsHandler = ({ onMapClick, onMapDoubleClick }) => {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
    dblclick(e) {
      onMapDoubleClick(e.latlng);
    }
  });
  return null;
};

const MapApp = () => {
  // Application states
  const [pois, setPois] = useState(INITIAL_POIS);
  const [filteredPois, setFilteredPois] = useState(INITIAL_POIS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPoi, setSelectedPoi] = useState(null);
  const [mapCenter, setMapCenter] = useState([37.785, -122.43]);
  const [mapZoom, setMapZoom] = useState(13);

  // Tabs for Sidebar ('search', 'route', 'custom-pins')
  const [activeTab, setActiveTab] = useState(0);

  // Routing State
  const [startPoint, setStartPoint] = useState(null); // { name: '', lat: 0, lng: 0 }
  const [endPoint, setEndPoint] = useState(null);
  const [routingMode, setRoutingMode] = useState('driving'); // driving, foot, bicycle
  const [routeLine, setRouteLine] = useState([]); // Array of [lat, lng]
  const [routeDistance, setRouteDistance] = useState(null); // in meters
  const [routeDuration, setRouteDuration] = useState(null); // in seconds
  const [routeInstructions, setRouteInstructions] = useState([]);
  const [isRoutingLoading, setIsRoutingLoading] = useState(false);

  // Custom User Pins
  const [customPins, setCustomPins] = useState([]);
  
  // Geolocation State
  const [userLocation, setUserLocation] = useState(null); // [lat, lng]
  const [isLocating, setIsLocating] = useState(false);

  // Snackbar Alerts
  const [toast, setToast] = useState({ open: false, message: '', severity: 'info' });

  // Filter effect when search query or selected category changes
  useEffect(() => {
    let result = pois;

    // Search query matches title or address
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (poi) =>
          poi.name.toLowerCase().includes(q) ||
          poi.address.toLowerCase().includes(q) ||
          poi.description.toLowerCase().includes(q)
      );
    }

    // Category chip selected
    if (selectedCategory !== 'all') {
      result = result.filter((poi) => poi.category === selectedCategory);
    }

    setFilteredPois(result);
  }, [searchQuery, selectedCategory, pois]);

  // Geolocation trigger
  const handleFindMe = () => {
    setIsLocating(true);
    if (!navigator.geolocation) {
      // Mock / fallback if Geolocation API is not supported
      setToast({
        open: true,
        message: 'Geolocation not supported. Zooming to mock user position.',
        severity: 'warning',
      });
      const mockLocation = [37.785, -122.44]; // San Francisco Civic Center Area
      setUserLocation(mockLocation);
      setMapCenter(mockLocation);
      setMapZoom(15);
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const currentCoords = [latitude, longitude];
        
        // Ensure user coordinate is reasonably close to San Francisco for demo.
        // If not, we still set it but inform the user
        const isFar = Math.abs(latitude - 37.78) > 2 || Math.abs(longitude - (-122.43)) > 2;
        
        setUserLocation(currentCoords);
        setMapCenter(currentCoords);
        setMapZoom(16);
        setIsLocating(false);
        setToast({
          open: true,
          message: isFar
            ? 'Found your location! Note: Routing demo database covers San Francisco, CA.'
            : 'Located successfully! Blue circle displays your current location.',
          severity: 'success',
        });
      },
      (error) => {
        console.error('Geolocation failed: ', error);
        // Standard sandboxed mock fallback
        const mockLocation = [37.7818, -122.4194]; // SF Civic Center
        setUserLocation(mockLocation);
        setMapCenter(mockLocation);
        setMapZoom(15);
        setIsLocating(false);
        setToast({
          open: true,
          message: 'Could not access geolocation. Placed a standard mockup user marker.',
          severity: 'info',
        });
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  // Click handler on empty map area to drop custom pin
  const handleMapClick = (latlng) => {
    // When clicking empty map, we can display a toast options to drop custom pin
    // Or let double click do the precise pin placement.
  };

  const handleMapDoubleClick = (latlng) => {
    const defaultName = `Custom Location ${customPins.length + 1}`;
    const newPin = {
      id: `custom-${Date.now()}`,
      name: defaultName,
      category: 'custom',
      lat: latlng.lat,
      lng: latlng.lng,
      rating: 5.0,
      reviews: 1,
      address: `lat: ${latlng.lat.toFixed(4)}, lng: ${latlng.lng.toFixed(4)}`,
      phone: 'N/A',
      description: 'Custom added bookmark. Feel free to use as starting/ending path terminals!',
      image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80',
      color: '#1976d2',
    };

    setCustomPins([newPin, ...customPins]);
    setPois((prev) => [newPin, ...prev]);
    setSelectedPoi(newPin);
    setToast({
      open: true,
      message: `Placed custom marker: "${defaultName}"! Check custom pins list.`,
      severity: 'success',
    });
  };

  const deleteCustomPin = (e, id) => {
    e.stopPropagation();
    setCustomPins(customPins.filter((pin) => pin.id !== id));
    setPois(pois.filter((poi) => poi.id !== id));
    if (selectedPoi && selectedPoi.id === id) {
      setSelectedPoi(null);
    }
    setToast({
      open: true,
      message: 'Custom pin deleted.',
      severity: 'info',
    });
  };

  // Route calculation execution
  const calculateRoute = async (startOverride = null, endOverride = null) => {
    const start = startOverride || startPoint;
    const end = endOverride || endPoint;

    if (!start || !end) {
      setToast({
        open: true,
        message: 'Please select both start and destination points to route.',
        severity: 'error',
      });
      return;
    }

    setIsRoutingLoading(true);
    setRouteLine([]);
    setRouteInstructions([]);

    // OSRM routing mode mapping
    // OSRM profiles: driving, foot (walking), car (driving), bicycle (cycling)
    let osrmProfile = 'driving';
    if (routingMode === 'foot') osrmProfile = 'foot';
    if (routingMode === 'bicycle') osrmProfile = 'bicycle';

    try {
      const response = await fetch(
        `https://router.project-osrm.org/route/v1/${osrmProfile}/${start.lng},${start.lat};${end.lng},${end.lat}?overview=full&geometries=geojson&steps=true`
      );
      const data = await response.json();

      if (data.code === 'Ok' && data.routes && data.routes[0]) {
        const route = data.routes[0];
        const coordinates = route.geometry.coordinates.map((coord) => [coord[1], coord[0]]);
        
        setRouteLine(coordinates);
        setRouteDistance(route.distance);
        setRouteDuration(route.duration);

        // Parse turn-by-turn steps
        const steps = route.legs[0].steps.map((step) => ({
          instruction: step.maneuver.instruction,
          distance: step.distance,
          duration: step.duration,
          name: step.name || 'Local Street',
        }));
        setRouteInstructions(steps);

        // Autofit map overlay on the route
        if (coordinates.length > 0) {
          // Center screen at midpoint of route
          const midpointIdx = Math.floor(coordinates.length / 2);
          setMapCenter(coordinates[midpointIdx]);
          setMapZoom(13);
        }

        setToast({
          open: true,
          message: `Calculated Route: ${(route.distance / 1609.34).toFixed(1)} miles.`,
          severity: 'success',
        });
      } else {
        throw new Error('OSRM could not resolve routing coordinates.');
      }
    } catch (error) {
      console.error(error);
      // Fallback straight-line polyline if server fails or limits rate
      const directLine = [
        [start.lat, start.lng],
        [end.lat, end.lng],
      ];
      setRouteLine(directLine);
      setRouteDistance(getDistance(start.lat, start.lng, end.lat, end.lng));
      setRouteDuration(getDistance(start.lat, start.lng, end.lat, end.lng) / 10); // arbitrary speed
      setRouteInstructions([
        { instruction: `Proceed North-East toward ${end.name}`, distance: 300, name: 'Direct Path' },
        { instruction: `Arrive at Destination: ${end.name}`, distance: 0, name: end.name },
      ]);
      setToast({
        open: true,
        message: 'Routing service unavailable. Reverted to straight path estimation.',
        severity: 'info',
      });
    } finally {
      setIsRoutingLoading(false);
    }
  };

  // Helper: Haversine distance algorithm (for straight-line fallback rendering)
  const getDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371e3; // meters
    const phi1 = (lat1 * Math.PI) / 180;
    const phi2 = (lat2 * Math.PI) / 180;
    const deltaPhi = ((lat2 - lat1) * Math.PI) / 180;
    const deltaLambda = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
      Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  // Format Helper: Seconds to Readable format
  const formatTime = (secs) => {
    const mins = Math.round(secs / 60);
    if (mins < 60) return `${mins} mins`;
    const hrs = Math.floor(mins / 60);
    const remainingMins = mins % 60;
    return `${hrs} hr ${remainingMins} mins`;
  };

  // Format Helper: Meters to Miles/Kilometers
  const formatDistance = (meters) => {
    if (meters < 1000) return `${Math.round(meters)} m`;
    const miles = (meters / 1609.34).toFixed(2);
    const km = (meters / 1000).toFixed(1);
    return `${miles} mi (${km} km)`;
  };

  // Trigger quick direction calculation from current selected POI
  const setQuickDestination = (poi, isStart = false) => {
    if (isStart) {
      setStartPoint({ name: poi.name, lat: poi.lat, lng: poi.lng });
    } else {
      setEndPoint({ name: poi.name, lat: poi.lat, lng: poi.lng });
    }
    setActiveTab(1); // switch sidebar to route tab
  };

  return (
    <Box sx={{ display: 'flex', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      
      {/* Dynamic Interactive Sidebar */}
      <Paper
        elevation={4}
        sx={{
          width: { xs: '100%', sm: 380, md: 420 },
          height: '100%',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
          flexShrink: 0,
        }}
      >
        {/* App Title Header */}
        <Box sx={{ p: 2, background: 'linear-gradient(135deg, #1565c0 30%, #1e88e5 90%)', color: '#fff' }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 1 }}>
            <MapIcon /> GeoExplore Maps
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.85, fontSize: '11px' }}>
            Interactive customizable mapping engine
          </Typography>
        </Box>

        {/* Sidebar Mode Tabs */}
        <Tabs
          value={activeTab}
          onChange={(e, val) => setActiveTab(val)}
          variant="fullWidth"
          indicatorColor="primary"
          textColor="primary"
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="Explore" icon={<SearchIcon style={{ fontSize: 20 }} />} iconPosition="start" sx={{ minHeight: 48 }} />
          <Tab label="Directions" icon={<DirectionsIcon style={{ fontSize: 20 }} />} iconPosition="start" sx={{ minHeight: 48 }} />
          <Tab label="My Pins" icon={<AddLocationAltIcon style={{ fontSize: 20 }} />} iconPosition="start" sx={{ minHeight: 48 }} />
        </Tabs>

        {/* Tab 0: Find & Explore POIs */}
        {activeTab === 0 && (
          <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            {/* Search and Filters */}
            <Box sx={{ p: 2, borderBottom: '1px solid #e0e0e0' }}>
              <TextField
                placeholder="Search spots, food, parks..."
                fullWidth
                variant="outlined"
                size="small"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{ mb: 1.5 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: 'text.secondary' }} />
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

              {/* Category selector slider */}
              <Box sx={{ display: 'flex', gap: 1, overflowX: 'auto', pb: 1, '&::-webkit-scrollbar': { height: '4px' } }}>
                {[
                  { id: 'all', label: 'All Places' },
                  { id: 'restaurant', label: 'Food 🍔' },
                  { id: 'park', label: 'Parks 🌲' },
                  { id: 'coffee', label: 'Cafe ☕' },
                  { id: 'hotel', label: 'Hotel 🏨' },
                  { id: 'attraction', label: 'Culture 🎡' },
                ].map((cat) => (
                  <Chip
                    key={cat.id}
                    label={cat.label}
                    onClick={() => setSelectedCategory(cat.id)}
                    color={selectedCategory === cat.id ? 'primary' : 'default'}
                    size="small"
                    clickable
                    sx={{ flexShrink: 0 }}
                  />
                ))}
              </Box>
            </Box>

            {/* List or Detailed POI View */}
            <Box className="custom-scrollbar" sx={{ flexGrow: 1, overflowY: 'auto' }}>
              {selectedPoi ? (
                // Detailed Information Mode
                <Box>
                  <CardMedia
                    component="img"
                    height="180"
                    image={selectedPoi.image}
                    alt={selectedPoi.name}
                  />
                  <CardContent sx={{ position: 'relative' }}>
                    <IconButton
                      size="small"
                      sx={{ position: 'absolute', top: 12, right: 12, bgcolor: 'rgba(0,0,0,0.06)' }}
                      onClick={() => setSelectedPoi(null)}
                    >
                      <CloseIcon />
                    </IconButton>

                    <Typography variant="h6" component="h2" sx={{ fontWeight: 'bold', mb: 0.5, pr: 3 }}>
                      {selectedPoi.name}
                    </Typography>

                    <Chip
                      label={selectedPoi.category.toUpperCase()}
                      size="small"
                      sx={{
                        bgcolor: getCategoryColor(selectedPoi.category),
                        color: '#fff',
                        mb: 1.5,
                        fontWeight: 'bold',
                        fontSize: '10px'
                      }}
                    />

                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                      <Rating value={selectedPoi.rating} readOnly precision={0.1} size="small" />
                      <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                        {selectedPoi.rating} ({selectedPoi.reviews} reviews)
                      </Typography>
                    </Box>

                    <Divider sx={{ my: 1.5 }} />

                    <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary', lineHeight: 1.6 }}>
                      {selectedPoi.description}
                    </Typography>

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LocationOnIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                        <Typography variant="body2" sx={{ fontSize: '13px' }}>{selectedPoi.address}</Typography>
                      </Box>
                      {selectedPoi.phone !== 'N/A' && (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <LocationOnIcon sx={{ display: 'none' }} />
                          <Typography variant="body2" color="primary" sx={{ fontSize: '13px', fontWeight: 'bold' }}>
                            📞 {selectedPoi.phone}
                          </Typography>
                        </Box>
                      )}
                    </Box>

                    {/* Routing Quick-Actions */}
                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                      <Button
                        variant="contained"
                        startIcon={<DriveEtaIcon />}
                        fullWidth
                        onClick={() => {
                          setQuickDestination(selectedPoi, false);
                          if (userLocation) {
                            setStartPoint({ name: 'My Current Location', lat: userLocation[0], lng: userLocation[1] });
                          }
                          // trigger routing calculation or prompt user
                        }}
                      >
                        Directions
                      </Button>
                      <Button
                        variant="outlined"
                        fullWidth
                        onClick={() => setQuickDestination(selectedPoi, true)}
                      >
                        Set Start
                      </Button>
                    </Box>
                  </CardContent>
                </Box>
              ) : (
                // Explorer Cards Mode
                <List sx={{ p: 0 }}>
                  {filteredPois.length === 0 ? (
                    <Box sx={{ p: 4, textAlign: 'center' }}>
                      <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
                        No places found
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Try adjusting your search criteria or double click the map to add custom pins.
                      </Typography>
                    </Box>
                  ) : (
                    filteredPois.map((poi) => (
                      <React.Fragment key={poi.id}>
                        <ListItem
                          button
                          onClick={() => {
                            setSelectedPoi(poi);
                            setMapCenter([poi.lat, poi.lng]);
                            setMapZoom(15);
                          }}
                          sx={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: 1.5,
                            p: 2,
                            '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.02)' },
                          }}
                        >
                          <Avatar sx={{ bgcolor: getCategoryColor(poi.category), borderRadius: 2 }}>
                            {getCategoryIcon(poi.category)}
                          </Avatar>
                          <Box sx={{ flexGrow: 1 }}>
                            <Typography variant="body1" sx={{ fontWeight: 'bold', fontSize: '15px' }}>
                              {poi.name}
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', my: 0.5 }}>
                              <Rating value={poi.rating} readOnly precision={0.1} size="small" />
                              <Typography variant="caption" sx={{ ml: 0.5, color: 'text.secondary' }}>
                                {poi.rating} ({poi.reviews})
                              </Typography>
                            </Box>
                            <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 0.5, lineHeight: 1.3 }}>
                              {poi.address}
                            </Typography>
                          </Box>
                        </ListItem>
                        <Divider />
                      </React.Fragment>
                    ))
                  )}
                </List>
              )}
            </Box>
          </Box>
        )}

        {/* Tab 1: Navigation and Route Calculation */}
        {activeTab === 1 && (
          <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', p: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
              <NavigationIcon sx={{ color: 'primary.main' }} /> Route Planner
            </Typography>

            {/* Quick point swapping input fields */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 2 }}>
              {/* Departure Choice */}
              <Box>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold', display: 'block', mb: 0.5 }}>
                  START POINT
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Choose starting location..."
                  value={startPoint ? startPoint.name : ''}
                  InputProps={{
                    readOnly: true,
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocationOnIcon color="success" />
                      </InputAdornment>
                    ),
                    endAdornment: startPoint && (
                      <IconButton size="small" onClick={() => setStartPoint(null)}>
                        <ClearIcon />
                      </IconButton>
                    ),
                  }}
                  sx={{ bgcolor: '#fbfbfb' }}
                />
                
                {/* Fast presets for Starting Point */}
                <Box sx={{ mt: 0.5, display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                  {userLocation && (
                    <Chip
                      size="small"
                      label="Use Geolocation"
                      icon={<MyLocationIcon style={{ fontSize: 13 }} />}
                      onClick={() => setStartPoint({ name: 'My Current Location', lat: userLocation[0], lng: userLocation[1] })}
                      sx={{ fontSize: '10px' }}
                    />
                  )}
                  {pois.slice(0, 3).map((poi) => (
                    <Chip
                      key={`start-chip-${poi.id}`}
                      size="small"
                      label={poi.name}
                      onClick={() => setStartPoint({ name: poi.name, lat: poi.lat, lng: poi.lng })}
                      sx={{ fontSize: '10px' }}
                    />
                  ))}
                </Box>
              </Box>

              {/* Destination Choice */}
              <Box>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold', display: 'block', mb: 0.5 }}>
                  DESTINATION POINT
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Choose arrival point..."
                  value={endPoint ? endPoint.name : ''}
                  InputProps={{
                    readOnly: true,
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocationOnIcon color="error" />
                      </InputAdornment>
                    ),
                    endAdornment: endPoint && (
                      <IconButton size="small" onClick={() => setEndPoint(null)}>
                        <ClearIcon />
                      </IconButton>
                    ),
                  }}
                  sx={{ bgcolor: '#fbfbfb' }}
                />

                {/* Fast presets for Destination Point */}
                <Box sx={{ mt: 0.5, display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                  {pois.slice(0, 4).reverse().map((poi) => (
                    <Chip
                      key={`end-chip-${poi.id}`}
                      size="small"
                      label={poi.name}
                      onClick={() => setEndPoint({ name: poi.name, lat: poi.lat, lng: poi.lng })}
                      sx={{ fontSize: '10px' }}
                    />
                  ))}
                </Box>
              </Box>
            </Box>

            {/* Travel Mode Tabs Selector */}
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold', mb: 0.5 }}>
              TRANSPORTATION TRAVEL MODE
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
              {/* Driving */}
              <Button
                variant={routingMode === 'driving' ? 'contained' : 'outlined'}
                size="small"
                startIcon={<DriveEtaIcon />}
                onClick={() => setRoutingMode('driving')}
                sx={{ flex: 1, textTransform: 'capitalize' }}
              >
                Drive
              </Button>
              {/* Walking */}
              <Button
                variant={routingMode === 'foot' ? 'contained' : 'outlined'}
                size="small"
                startIcon={<DirectionsWalkIcon />}
                onClick={() => setRoutingMode('foot')}
                sx={{ flex: 1, textTransform: 'capitalize' }}
              >
                Walk
              </Button>
              {/* Cycling */}
              <Button
                variant={routingMode === 'bicycle' ? 'contained' : 'outlined'}
                size="small"
                startIcon={<DirectionsBikeIcon />}
                onClick={() => setRoutingMode('bicycle')}
                sx={{ flex: 1, textTransform: 'capitalize' }}
              >
                Bike
              </Button>
            </Box>

            <Button
              variant="contained"
              color="primary"
              fullWidth
              size="large"
              disabled={isRoutingLoading || !startPoint || !endPoint}
              onClick={() => calculateRoute()}
              sx={{ fontWeight: 'bold', height: 48, mb: 2 }}
            >
              {isRoutingLoading ? <CircularProgress size={24} color="inherit" /> : 'Calculate Route'}
            </Button>

            {/* Turn-by-Turn Result Panel */}
            {routeLine.length > 0 && (
              <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <Divider sx={{ mb: 2 }} />
                
                {/* Statistics Box */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', bgcolor: '#f4f6f9', p: 1.5, borderRadius: 1.5, mb: 1.5 }}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">TOTAL DISTANCE</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>{formatDistance(routeDistance)}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">TRAVEL TIME</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 'bold', color: 'success.main' }}>{formatTime(routeDuration)}</Typography>
                  </Box>
                </Box>

                {/* Turn Instruction list */}
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                  Turn-by-Turn Directions
                </Typography>
                
                <Box className="custom-scrollbar" sx={{ flexGrow: 1, overflowY: 'auto', p: 0.5 }}>
                  <List size="small" sx={{ p: 0 }}>
                    {routeInstructions.map((step, idx) => (
                      <React.Fragment key={`step-${idx}`}>
                        <ListItem sx={{ px: 0, py: 1 }}>
                          <ListItemIcon sx={{ minWidth: 32 }}>
                            <Avatar sx={{ width: 24, height: 24, fontSize: '11px', bgcolor: 'primary.light' }}>{idx + 1}</Avatar>
                          </ListItemIcon>
                          <ListItemText
                            primary={step.instruction}
                            secondary={`For ${formatDistance(step.distance)}`}
                            primaryTypographyProps={{ fontSize: '13px' }}
                            secondaryTypographyProps={{ fontSize: '11px' }}
                          />
                        </ListItem>
                        {idx < routeInstructions.length - 1 && <Divider component="li" variant="inset" />}
                      </React.Fragment>
                    ))}
                  </List>
                </Box>
              </Box>
            )}
          </Box>
        )}

        {/* Tab 2: Custom Saved Pins */}
        {activeTab === 2 && (
          <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', p: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
              <AddLocationAltIcon sx={{ color: 'primary.main' }} /> Saved Bookmarks
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
              Double-click anywhere on the map to place custom markers. They can be renamed, saved, deleted, and used for calculating navigation paths instantly.
            </Typography>

            <Box className="custom-scrollbar" sx={{ flexGrow: 1, overflowY: 'auto' }}>
              {customPins.length === 0 ? (
                <Box sx={{ p: 4, textAlign: 'center', border: '2px dashed #e0e0e0', borderRadius: 2, mt: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    No custom pins saved yet.
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                    Try double clicking anywhere on the map grid!
                  </Typography>
                </Box>
              ) : (
                <List sx={{ p: 0 }}>
                  {customPins.map((pin) => (
                    <Card key={pin.id} sx={{ mb: 1.5, position: 'relative' }}>
                      <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <Box sx={{ cursor: 'pointer' }} onClick={() => {
                            setSelectedPoi(pin);
                            setMapCenter([pin.lat, pin.lng]);
                            setMapZoom(16);
                          }}>
                            <Typography variant="body1" sx={{ fontWeight: 'bold', fontSize: '14px' }}>
                              📍 {pin.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" display="block">
                              {pin.address}
                            </Typography>
                          </Box>
                          
                          <IconButton
                            size="small"
                            color="error"
                            onClick={(e) => deleteCustomPin(e, pin.id)}
                            sx={{ p: 0.5 }}
                          >
                            <ClearIcon fontSize="small" />
                          </IconButton>
                        </Box>

                        <Divider sx={{ my: 1 }} />

                        {/* Quick routing anchors */}
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <Button
                            size="small"
                            variant="outlined"
                            sx={{ fontSize: '10px', py: 0.2 }}
                            onClick={() => setQuickDestination(pin, true)}
                          >
                            Start Point
                          </Button>
                          <Button
                            size="small"
                            variant="outlined"
                            sx={{ fontSize: '10px', py: 0.2 }}
                            onClick={() => setQuickDestination(pin, false)}
                          >
                            Destination
                          </Button>
                        </Box>
                      </CardContent>
                    </Card>
                  ))}
                </List>
              )}
            </Box>
          </Box>
        )}
      </Paper>

      {/* Main Map Container Wrapper Area */}
      <Box sx={{ flexGrow: 1, height: '100%', position: 'relative' }}>
        
        {/* Geolocation Button overlay */}
        <Box sx={{ position: 'absolute', bottom: 24, right: 24, zIndex: 1000 }}>
          <Tooltip title="Match my location" placement="left">
            <IconButton
              size="large"
              onClick={handleFindMe}
              sx={{
                bgcolor: '#ffffff',
                color: '#1976d2',
                boxShadow: '0 4px 14px rgba(0,0,0,0.3)',
                '&:hover': { bgcolor: '#f4f6f9' },
                width: 56,
                height: 56,
              }}
              disabled={isLocating}
            >
              {isLocating ? <CircularProgress size={24} /> : <MyLocationIcon fontSize="medium" />}
            </IconButton>
          </Tooltip>
        </Box>

        {/* Floating Quick Summary on Routing Mode */}
        {routeLine.length > 0 && (
          <Paper
            elevation={3}
            sx={{
              position: 'absolute',
              top: 24,
              left: 24,
              zIndex: 1000,
              p: 1.5,
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              borderRadius: 2,
              backdropFilter: 'blur(4px)',
              bgcolor: 'rgba(255, 255, 255, 0.95)',
              borderLeft: '4px solid #1976d2'
            }}
          >
            <DirectionsIcon color="primary" />
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1 }}>ROUTE TO {endPoint?.name.toUpperCase()}</Typography>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                {formatDistance(routeDistance)} — {formatTime(routeDuration)} ({routingMode})
              </Typography>
            </Box>
            <IconButton size="small" onClick={() => {
              setRouteLine([]);
              setRouteInstructions([]);
            }}>
              <ClearIcon size="small" />
            </IconButton>
          </Paper>
        )}

        {/* Leaflet React component wrapper */}
        <MapContainer
          center={mapCenter}
          zoom={mapZoom}
          zoomControl={false} // Disable default zoom control so we place Custom or let standard render
          scrollWheelZoom={true}
          doubleClickZoom={false} // Double click is custom action for adding pins
        >
          {/* Zoom controls placed beautifully at top-right */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />

          {/* Dynamic Flyer / Center controller */}
          <MapController center={mapCenter} zoom={mapZoom} />

          {/* Handler for double click drops */}
          <MapEventsHandler
            onMapClick={handleMapClick}
            onMapDoubleClick={handleMapDoubleClick}
          />

          {/* Geolocation Marker */}
          {userLocation && (
            <Marker
              position={userLocation}
              icon={L.divIcon({
                html: '<div class="user-geolocation-marker"></div>',
                className: 'custom-leaflet-marker',
                iconSize: [20, 20],
                iconAnchor: [10, 10],
              })}
            >
              <Popup>
                <div style={{ padding: '4px' }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>My Current Location</Typography>
                  <Typography variant="caption" color="text.secondary">Ready to navigate!</Typography>
                </div>
              </Popup>
            </Marker>
          )}

          {/* Custom Points of Interest Markers */}
          {pois.map((poi) => {
            const isSelected = selectedPoi && selectedPoi.id === poi.id;
            return (
              <Marker
                key={`marker-${poi.id}`}
                position={[poi.lat, poi.lng]}
                icon={createCustomMarker(poi.category, isSelected)}
                eventHandlers={{
                  click: () => {
                    setSelectedPoi(poi);
                    setMapCenter([poi.lat, poi.lng]);
                    setMapZoom(15);
                  },
                }}
              >
                <Popup>
                  <Box sx={{ p: 0.5, maxWidth: 220 }}>
                    <Typography variant="body2" sx={{ fontWeight: 'bold', mb: 0.5 }}>
                      {poi.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                      {poi.address}
                    </Typography>
                    
                    <Divider sx={{ my: 1 }} />
                    
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Button
                        size="small"
                        variant="contained"
                        sx={{ fontSize: '10px', py: 0.2 }}
                        onClick={() => {
                          setQuickDestination(poi, false);
                          if (userLocation) {
                            setStartPoint({ name: 'My Current Location', lat: userLocation[0], lng: userLocation[1] });
                          }
                        }}
                      >
                        Route
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        sx={{ fontSize: '10px', py: 0.2 }}
                        onClick={() => {
                          setSelectedPoi(poi);
                          setActiveTab(0);
                        }}
                      >
                        Info
                      </Button>
                    </Box>
                  </Box>
                </Popup>
              </Marker>
            );
          })}

          {/* Polyline Route */}
          {routeLine.length > 0 && (
            <Polyline
              positions={routeLine}
              pathOptions={{
                color: '#1e88e5',
                weight: 6,
                opacity: 0.85,
                lineJoin: 'round',
                lineCap: 'round',
              }}
            />
          )}

          {/* Additional decorative outline style on routing */}
          {routeLine.length > 0 && (
            <Polyline
              positions={routeLine}
              pathOptions={{
                color: '#1565c0',
                weight: 2,
                dashArray: '5, 8',
                opacity: 0.95,
              }}
            />
          )}
        </MapContainer>
      </Box>

      {/* Snackbar Toasts */}
      <Snackbar
        open={toast.open}
        autoHideDuration={6050}
        onClose={() => setToast({ ...toast, open: false })}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setToast({ ...toast, open: false })}
          severity={toast.severity}
          sx={{ width: '100%', fontWeight: 'bold', boxShadow: 3 }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default MapApp;

