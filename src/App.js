import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  IconButton,
  Rating,
  Divider,
  Chip,
  Avatar,
  LinearProgress,
  Tabs,
  Tab,
  Paper,
  Badge,
  AppBar,
  Toolbar,
  Menu,
  MenuItem,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  useTheme,
  useMediaQuery,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Tooltip,
} from '@mui/material';
import {
  Add as AddIcon,
  Remove as RemoveIcon,
  ShoppingCart as ShoppingCartIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  Share as ShareIcon,
  Star as StarIcon,
  CheckCircle as CheckCircleIcon,
  ExpandMore as ExpandMoreIcon,
  Menu as MenuIcon,
  Person as PersonIcon,
  LocalShipping as ShippingIcon,
  VerifiedUser as VerifiedIcon,
  Cached as ReturnsIcon,
  ThumbUp as ThumbUpIcon,
  ThumbUpOutlined as ThumbUpOutlinedIcon,
} from '@mui/icons-material';

// Mock Product Data
const PRODUCT = {
  id: 'prod-101',
  brand: 'AeroSound',
  title: 'AeroSound Max Wireless Headphones',
  tagline: 'Experience Pure Sound, Uncompromised Comfort',
  rating: 4.8,
  reviewCount: 128,
  originalPrice: 349.99,
  discountPrice: 249.99,
  description: 'Featuring industry-leading Active Noise Cancellation (ANC), custom-engineered 40mm dynamic drivers, and an ultra-lightweight ergonomic design. AeroSound Max delivers studio-quality audio with up to 60 hours of battery life on a single charge.',
  features: [
    'Hybrid Active Noise Cancellation (up to 40dB reduction)',
    'High-Resolution Audio certified with LDAC support',
    '60-Hour Battery Life with Fast Charging (10 mins = 5 hours)',
    'Multipoint Bluetooth 5.2 connection for seamless switching',
    'Ergonomic memory foam earcups with breathable protein leather',
  ],
  variants: {
    colors: [
      { id: 'obsidian', name: 'Obsidian Black', hex: '#1a1a1a', images: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
      ]},
      { id: 'platinum', name: 'Platinum Silver', hex: '#d1d5db', images: [
        'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1577174881658-0f30ed549adc?auto=format&fit=crop&w=800&q=80',
      ]},
      { id: 'navy', name: 'Midnight Navy', hex: '#1e3a8a', images: [
        'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      ]}
    ],
    sizes: [
      { id: 'standard', name: 'Standard Fit', description: 'Optimized for daily commute & office' },
      { id: 'pro', name: 'Pro Fit (+ $30)', description: 'Enhanced clamping force & sweatproof pads for sports', extraPrice: 30 }
    ]
  },
  specs: [
    { label: 'Driver Size', value: '40 mm Dynamic' },
    { label: 'Frequency Response', value: '4Hz - 40,000Hz' },
    { label: 'Connectivity', value: 'Bluetooth 5.2, 3.5mm Audio Jack' },
    { label: 'Codecs Supported', value: 'LDAC, AAC, SBC' },
    { label: 'Water Resistance', value: 'IPX4 (Pro Fit: IPX5)' },
  ],
  reviews: [
    {
      id: 1,
      user: 'Sarah Jenkins',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
      rating: 5,
      date: '2024-02-15',
      title: 'Absolute perfection! Best ANC on the market',
      comment: 'I use these daily for my train commute and office work. The active noise cancellation is magical—it completely silences the low rumble of the train. Battery life is insane, I only charge them once every two weeks!',
      verified: true,
      helpful: 42,
    },
    {
      id: 2,
      user: 'Michael Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
      rating: 5,
      date: '2024-02-10',
      title: 'Audiophile grade wireless sound',
      comment: 'With LDAC enabled, the soundstage is incredibly wide and detailed. Highs are crisp without being fatiguing, and the bass is punchy and well-controlled. Highly recommend the Pro Fit if you plan to jog with them.',
      verified: true,
      helpful: 28,
    },
    {
      id: 3,
      user: 'Emily Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80',
      rating: 4,
      date: '2024-02-01',
      title: 'Super comfortable, but app could be better',
      comment: 'The earcups are incredibly soft and do not hurt my ears even after 6 hours of continuous wear. The sound is amazing. My only minor complaint is that the companion app takes a few seconds to connect sometimes.',
      verified: true,
      helpful: 15,
    }
  ]
};

export default function App() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // State
  const [selectedColor, setSelectedColor] = useState(PRODUCT.variants.colors[0]);
  const [selectedSize, setSelectedSize] = useState(PRODUCT.variants.sizes[0]);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [reviews, setReviews] = useState(PRODUCT.reviews);
  const [reviewFilter, setReviewFilter] = useState('all');

  // Review Form State
  const [openReviewDialog, setOpenReviewDialog] = useState(false);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewTitle, setNewReviewTitle] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');

  // Notification State
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Ref for scrolling to reviews
  const reviewsRef = useRef(null);

  // Update active image index when color changes
  useEffect(() => {
    setActiveImageIndex(0);
  }, [selectedColor]);

  const handleQuantityChange = (type) => {
    if (type === 'increment') {
      setQuantity((prev) => prev + 1);
    } else if (type === 'decrement' && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    const itemPrice = PRODUCT.discountPrice + (selectedSize.extraPrice || 0);
    const cartItem = {
      id: `${PRODUCT.id}-${selectedColor.id}-${selectedSize.id}`,
      title: PRODUCT.title,
      color: selectedColor.name,
      size: selectedSize.name,
      price: itemPrice,
      quantity,
      image: selectedColor.images[0],
    };

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === cartItem.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, cartItem];
    });

    setSnackbar({
      open: true,
      message: `Added ${quantity}x ${PRODUCT.title} (${selectedColor.name}, ${selectedSize.name}) to cart!`,
      severity: 'success',
    });
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReviewName || !newReviewTitle || !newReviewComment) {
      setSnackbar({
        open: true,
        message: 'Please fill in all fields to submit your review.',
        severity: 'error',
      });
      return;
    }

    const newReview = {
      id: reviews.length + 1,
      user: newReviewName,
      avatar: '',
      rating: newReviewRating,
      date: new Date().toISOString().split('T')[0],
      title: newReviewTitle,
      comment: newReviewComment,
      verified: true,
      helpful: 0,
    };

    setReviews([newReview, ...reviews]);
    setOpenReviewDialog(false);
    setNewReviewName('');
    setNewReviewRating(5);
    setNewReviewTitle('');
    setNewReviewComment('');
    setSnackbar({
      open: true,
      message: 'Thank you! Your review has been submitted successfully.',
      severity: 'success',
    });
  };

  const handleHelpfulClick = (id) => {
    setReviews((prev) =>
      prev.map((rev) => (rev.id === id ? { ...rev, helpful: rev.helpful + 1, hasVoted: true } : rev))
    );
  };

  const scrollToReviews = () => {
    reviewsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredReviews = reviews.filter((rev) => {
    if (reviewFilter === 'all') return true;
    return rev.rating === parseInt(reviewFilter);
  });

  const currentPrice = PRODUCT.discountPrice + (selectedSize.extraPrice || 0);
  const originalPrice = PRODUCT.originalPrice + (selectedSize.extraPrice || 0);

  return (
    <Box sx={{ bgcolor: '#f9fafb', minHeight: '100vh', pb: isMobile ? 10 : 6 }}>
      {/* Navigation Bar */}
      <AppBar position="sticky" elevation={1} sx={{ bgcolor: '#ffffff', color: '#111827' }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography
                variant="h6"
                noWrap
                component="a"
                href="#"
                sx={{
                  fontWeight: 800,
                  letterSpacing: '.1rem',
                  color: 'inherit',
                  textDecoration: 'none',
                  background: 'linear-gradient(45deg, #2563eb, #3b82f6)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                AEROSOUND
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <IconButton color="inherit" onClick={() => setIsFavorite(!isFavorite)}>
                {isFavorite ? <FavoriteIcon sx={{ color: '#ef4444' }} /> : <FavoriteBorderIcon />}
              </IconButton>
              <IconButton color="inherit">
                <Badge badgeContent={cart.reduce((acc, item) => acc + item.quantity, 0)} color="primary">
                  <ShoppingCartIcon />
                </Badge>
              </IconButton>
              <Avatar sx={{ bgcolor: '#2563eb', width: 35, height: 35 }}>
                <PersonIcon />
              </Avatar>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Grid container spacing={4}>
          {/* Left Column: Multi-Image Gallery */}
          <Grid item xs={12} md={6}>
            <Box sx={{ position: 'sticky', top: 90 }}>
              {/* Main Image Display */}
              <Paper
                elevation={0}
                sx={{
                  position: 'relative',
                  borderRadius: 4,
                  overflow: 'hidden',
                  bgcolor: '#f3f4f6',
                  aspectRatio: '1/1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid #e5e7eb',
                  transition: 'all 0.3s ease',
                }}
              >
                <Box
                  component="img"
                  src={selectedColor.images[activeImageIndex]}
                  alt={`${PRODUCT.title} - ${selectedColor.name}`}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',
                    '&:hover': {
                      transform: 'scale(1.05)',
                    },
                  }}
                />
                <Chip
                  label="28% OFF"
                  color="error"
                  size="small"
                  sx={{
                    position: 'absolute',
                    top: 16,
                    left: 16,
                    fontWeight: 'bold',
                    borderRadius: 1,
                  }}
                />
              </Paper>

              {/* Thumbnail Row */}
              <Grid container spacing={2} sx={{ mt: 2 }}>
                {selectedColor.images.map((img, idx) => (
                  <Grid item xs={3} key={idx}>
                    <Paper
                      elevation={0}
                      onClick={() => setActiveImageIndex(idx)}
                      sx={{
                        borderRadius: 2,
                        overflow: 'hidden',
                        cursor: 'pointer',
                        aspectRatio: '1/1',
                        border: activeImageIndex === idx ? '2px solid #2563eb' : '2px solid transparent',
                        boxShadow: activeImageIndex === idx ? theme.shadows[2] : 'none',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          opacity: 0.8,
                        },
                      }}
                    >
                      <Box
                        component="img"
                        src={img}
                        alt={`Thumbnail ${idx + 1}`}
                        sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Grid>

          {/* Right Column: Product Details & Selectors */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {/* Brand & Title */}
              <Box>
                <Typography variant="subtitle2" color="primary" sx={{ fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }}>
                  {PRODUCT.brand}
                </Typography>
                <Typography variant="h4" component="h1" sx={{ fontWeight: 800, mt: 0.5, color: '#111827' }}>
                  {PRODUCT.title}
                </Typography>
                <Typography variant="subtitle1" color="text.secondary" sx={{ fontStyle: 'italic', mt: 0.5 }}>
                  {PRODUCT.tagline}
                </Typography>
              </Box>

              {/* Rating Summary */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Rating value={PRODUCT.rating} precision={0.1} readOnly size="small" />
                <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>
                  {PRODUCT.rating}
                </Typography>
                <Typography
                  variant="body2"
                  color="primary"
                  onClick={scrollToReviews}
                  sx={{ cursor: 'pointer', textDecoration: 'underline', fontWeight: 500 }}
                >
                  ({reviews.length} customer reviews)
                </Typography>
              </Box>

              <Divider />

              {/* Pricing */}
              <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#2563eb' }}>
                  ${currentPrice.toFixed(2)}
                </Typography>
                <Typography variant="h6" sx={{ textDecoration: 'line-through', color: 'text.secondary', fontWeight: 500 }}>
                  ${originalPrice.toFixed(2)}
                </Typography>
                <Chip label="Save $100.00" color="success" size="small" sx={{ fontWeight: 600, borderRadius: 1 }} />
              </Box>

              {/* Description */}
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                {PRODUCT.description}
              </Typography>

              {/* Color Variant Selector */}
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#111827' }}>
                  Color: <Box component="span" sx={{ fontWeight: 500, color: 'text.secondary' }}>{selectedColor.name}</Box>
                </Typography>
                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  {PRODUCT.variants.colors.map((color) => (
                    <Tooltip title={color.name} key={color.id} arrow>
                      <IconButton
                        onClick={() => setSelectedColor(color)}
                        sx={{
                          width: 36,
                          height: 36,
                          bgcolor: color.hex,
                          border: selectedColor.id === color.id ? '2px solid #2563eb' : '2px solid #e5e7eb',
                          boxShadow: selectedColor.id === color.id ? '0 0 0 2px #ffffff' : 'none',
                          '&:hover': {
                            bgcolor: color.hex,
                            opacity: 0.9,
                          },
                        }}
                      />
                    </Tooltip>
                  ))}
                </Box>
              </Box>

              {/* Size/Fit Variant Selector */}
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#111827' }}>
                  Fit Option:
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {PRODUCT.variants.sizes.map((size) => (
                    <Paper
                      key={size.id}
                      elevation={0}
                      onClick={() => setSelectedSize(size)}
                      sx={{
                        p: 1.5,
                        border: selectedSize.id === size.id ? '2px solid #2563eb' : '1px solid #e5e7eb',
                        borderRadius: 2,
                        cursor: 'pointer',
                        bgcolor: selectedSize.id === size.id ? '#eff6ff' : '#ffffff',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          borderColor: '#2563eb',
                        },
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#111827' }}>
                          {size.name}
                        </Typography>
                        {size.extraPrice && (
                          <Chip label={`+$${size.extraPrice}`} size="small" color="primary" variant="outlined" sx={{ fontWeight: 600 }} />
                        )}
                      </Box>
                      <Typography variant="caption" color="text.secondary">
                        {size.description}
                      </Typography>
                    </Paper>
                  ))}
                </Box>
              </Box>

              {/* Quantity & Add to Cart (Desktop Flow) */}
              {!isMobile && (
                <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      border: '1px solid #e5e7eb',
                      borderRadius: 2,
                      bgcolor: '#ffffff',
                    }}
                  >
                    <IconButton onClick={() => handleQuantityChange('decrement')} size="small" sx={{ p: 1 }}>
                      <RemoveIcon fontSize="small" />
                    </IconButton>
                    <Typography sx={{ width: 40, textAlign: 'center', fontWeight: 700 }}>
                      {quantity}
                    </Typography>
                    <IconButton onClick={() => handleQuantityChange('increment')} size="small" sx={{ p: 1 }}>
                      <AddIcon fontSize="small" />
                    </IconButton>
                  </Box>

                  <Button
                    variant="contained"
                    size="large"
                    fullWidth
                    onClick={handleAddToCart}
                    startIcon={<ShoppingCartIcon />}
                    sx={{
                      borderRadius: 2,
                      py: 1.5,
                      fontWeight: 700,
                      textTransform: 'none',
                      fontSize: '1rem',
                      boxShadow: 'none',
                      '&:hover': {
                        boxShadow: 'none',
                      },
                    }}
                  >
                    Add to Cart
                  </Button>
                </Box>
              )}

              {/* Trust Badges */}
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item xs={4}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', p: 1 }}>
                    <ShippingIcon color="primary" sx={{ mb: 0.5 }} />
                    <Typography variant="caption" sx={{ fontWeight: 600, color: '#111827' }}>Free Shipping</Typography>
                    <Typography variant="caption" color="text.secondary">On all orders</Typography>
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', p: 1 }}>
                    <VerifiedIcon color="primary" sx={{ mb: 0.5 }} />
                    <Typography variant="caption" sx={{ fontWeight: 600, color: '#111827' }}>2 Year Warranty</Typography>
                    <Typography variant="caption" color="text.secondary">100% Guaranteed</Typography>
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', p: 1 }}>
                    <ReturnsIcon color="primary" sx={{ mb: 0.5 }} />
                    <Typography variant="caption" sx={{ fontWeight: 600, color: '#111827' }}>30-Day Returns</Typography>
                    <Typography variant="caption" color="text.secondary">Easy & hassle-free</Typography>
                  </Box>
                </Grid>
              </Grid>

              {/* Accordion Details */}
              <Box sx={{ mt: 1 }}>
                <Accordion elevation={0} sx={{ border: '1px solid #e5e7eb', borderRadius: '8px !important', mb: 1 }}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography sx={{ fontWeight: 700, fontSize: '0.9rem' }}>Key Features</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Box component="ul" sx={{ pl: 2, m: 0, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                      {PRODUCT.features.map((feat, idx) => (
                        <Box component="li" key={idx} sx={{ fontSize: '0.875rem', color: 'text.secondary' }}>
                          {feat}
                        </Box>
                      ))}
                    </Box>
                  </AccordionDetails>
                </Accordion>

                <Accordion elevation={0} sx={{ border: '1px solid #e5e7eb', borderRadius: '8px !important' }}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography sx={{ fontWeight: 700, fontSize: '0.9rem' }}>Technical Specifications</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Grid container spacing={1}>
                      {PRODUCT.specs.map((spec, idx) => (
                        <React.Fragment key={idx}>
                          <Grid item xs={6}>
                            <Typography variant="body2" sx={{ fontWeight: 600, color: '#4b5563' }}>{spec.label}</Typography>
                          </Grid>
                          <Grid item xs={6}>
                            <Typography variant="body2" color="text.secondary">{spec.value}</Typography>
                          </Grid>
                          {idx < PRODUCT.specs.length - 1 && <Grid item xs={12}><Divider /></Grid>}
                        </React.Fragment>
                      ))}
                    </Grid>
                  </AccordionDetails>
                </Accordion>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* Detailed Customer Review Section */}
        <Box ref={reviewsRef} sx={{ mt: 8, mb: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 3, color: '#111827' }}>
            Customer Reviews
          </Typography>

          <Grid container spacing={4}>
            {/* Review Summary Breakdown */}
            <Grid item xs={12} md={4}>
              <Paper elevation={0} sx={{ p: 3, border: '1px solid #e5e7eb', borderRadius: 4, bgcolor: '#ffffff' }}>
                <Box sx={{ textAlign: 'center', mb: 3 }}>
                  <Typography variant="h3" sx={{ fontWeight: 800, color: '#111827' }}>
                    {PRODUCT.rating}
                  </Typography>
                  <Rating value={PRODUCT.rating} precision={0.1} readOnly size="large" sx={{ my: 1 }} />
                  <Typography variant="body2" color="text.secondary">
                    Based on {reviews.length} reviews
                  </Typography>
                </Box>

                {/* Progress Bars */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {[5, 4, 3, 2, 1].map((stars) => {
                    const count = reviews.filter((r) => r.rating === stars).length;
                    const percentage = reviews.length ? (count / reviews.length) * 100 : 0;
                    return (
                      <Box key={stars} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Typography variant="body2" sx={{ minWidth: 12, fontWeight: 600 }}>
                          {stars}
                        </Typography>
                        <StarIcon sx={{ color: '#faaf00', fontSize: 18 }} />
                        <LinearProgress
                          variant="determinate"
                          value={percentage}
                          sx={{
                            flexGrow: 1,
                            height: 8,
                            borderRadius: 4,
                            bgcolor: '#f3f4f6',
                            '& .MuiLinearProgress-bar': {
                              borderRadius: 4,
                              bgcolor: '#faaf00',
                            },
                          }}
                        />
                        <Typography variant="body2" color="text.secondary" sx={{ minWidth: 24, textAlign: 'right' }}>
                          {count}
                        </Typography>
                      </Box>
                    );
                  })}
                </Box>

                <Button
                  variant="outlined"
                  fullWidth
                  onClick={() => setOpenReviewDialog(true)}
                  sx={{ mt: 3, borderRadius: 2, fontWeight: 700, textTransform: 'none' }}
                >
                  Write a Review
                </Button>
              </Paper>
            </Grid>

            {/* Review List & Filters */}
            <Grid item xs={12} md={8}>
              {/* Filter Tabs */}
              <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                <Tabs
                  value={reviewFilter}
                  onChange={(e, val) => setReviewFilter(val)}
                  variant="scrollable"
                  scrollButtons="auto"
                >
                  <Tab label="All Reviews" value="all" sx={{ fontWeight: 700, textTransform: 'none' }} />
                  <Tab label="5 Star" value="5" sx={{ fontWeight: 700, textTransform: 'none' }} />
                  <Tab label="4 Star" value="4" sx={{ fontWeight: 700, textTransform: 'none' }} />
                  <Tab label="3 Star" value="3" sx={{ fontWeight: 700, textTransform: 'none' }} />
                </Tabs>
              </Box>

              {/* Reviews List */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {filteredReviews.length === 0 ? (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <Typography color="text.secondary">No reviews found matching this rating.</Typography>
                  </Box>
                ) : (
                  filteredReviews.map((review) => (
                    <Paper
                      key={review.id}
                      elevation={0}
                      sx={{ p: 3, border: '1px solid #e5e7eb', borderRadius: 3, bgcolor: '#ffffff' }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Avatar src={review.avatar} sx={{ bgcolor: '#2563eb', fontWeight: 700 }}>
                            {review.user.charAt(0)}
                          </Avatar>
                          <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#111827' }}>
                                {review.user}
                              </Typography>
                              {review.verified && (
                                <Chip
                                  label="Verified Purchase"
                                  color="success"
                                  size="small"
                                  variant="outlined"
                                  icon={<CheckCircleIcon style={{ fontSize: 14 }} />}
                                  sx={{ height: 20, fontSize: '0.7rem', fontWeight: 600 }}
                                />
                              )}
                            </Box>
                            <Typography variant="caption" color="text.secondary">
                              Reviewed on {review.date}
                            </Typography>
                          </Box>
                        </Box>
                        <Rating value={review.rating} readOnly size="small" />
                      </Box>

                      <Typography variant="subtitle1" sx={{ fontWeight: 700, mt: 2, color: '#111827' }}>
                        {review.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1, lineHeight: 1.6 }}>
                        {review.comment}
                      </Typography>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                        <Typography variant="caption" color="text.secondary">
                          Was this review helpful?
                        </Typography>
                        <Button
                          size="small"
                          variant="outlined"
                          disabled={review.hasVoted}
                          onClick={() => handleHelpfulClick(review.id)}
                          startIcon={review.hasVoted ? <ThumbUpIcon /> : <ThumbUpOutlinedIcon />}
                          sx={{ borderRadius: 1.5, textTransform: 'none', py: 0.2, px: 1, fontSize: '0.75rem' }}
                        >
                          Helpful ({review.helpful})
                        </Button>
                      </Box>
                    </Paper>
                  ))
                )}
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>

      {/* Sticky Bottom Bar (Mobile Viewport Only) */}
      {isMobile && (
        <Paper
          elevation={10}
          sx={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 1100,
            p: 2,
            bgcolor: '#ffffff',
            borderTop: '1px solid #e5e7eb',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              component="img"
              src={selectedColor.images[0]}
              alt={PRODUCT.title}
              sx={{ width: 48, height: 48, borderRadius: 1, objectFit: 'cover', border: '1px solid #e5e7eb' }}
            />
            <Box>
              <Typography variant="subtitle2" noWrap sx={{ fontWeight: 700, maxWidth: 140, color: '#111827' }}>
                {PRODUCT.title}
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 800, color: '#2563eb' }}>
                ${currentPrice.toFixed(2)}
              </Typography>
            </Box>
          </Box>

          <Button
            variant="contained"
            onClick={handleAddToCart}
            startIcon={<ShoppingCartIcon />}
            sx={{
              flexGrow: 1,
              borderRadius: 2,
              py: 1.2,
              fontWeight: 700,
              textTransform: 'none',
              boxShadow: 'none',
            }}
          >
            Add to Cart
          </Button>
        </Paper>
      )}

      {/* Write a Review Dialog */}
      <Dialog open={openReviewDialog} onClose={() => setOpenReviewDialog(false)} fullWidth maxWidth="sm">
        <form onSubmit={handleReviewSubmit}>
          <DialogTitle sx={{ fontWeight: 800 }}>Write a Review</DialogTitle>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 1 }}>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>
                Overall Rating
              </Typography>
              <Rating
                value={newReviewRating}
                onChange={(e, val) => setNewReviewRating(val || 5)}
                size="large"
              />
            </Box>

            <TextField
              label="Your Name"
              fullWidth
              required
              value={newReviewName}
              onChange={(e) => setNewReviewName(e.target.value)}
              variant="outlined"
            />

            <TextField
              label="Review Title"
              fullWidth
              required
              placeholder="e.g. Amazing sound quality!"
              value={newReviewTitle}
              onChange={(e) => setNewReviewTitle(e.target.value)}
              variant="outlined"
            />

            <TextField
              label="Review Comments"
              fullWidth
              required
              multiline
              rows={4}
              placeholder="What did you like or dislike? How is the sound, comfort, and battery life?"
              value={newReviewComment}
              onChange={(e) => setNewReviewComment(e.target.value)}
              variant="outlined"
            />
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setOpenReviewDialog(false)} sx={{ fontWeight: 700, textTransform: 'none' }}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" sx={{ fontWeight: 700, textTransform: 'none', borderRadius: 2 }}>
              Submit Review
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%', fontWeight: 600 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

