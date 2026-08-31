import React, { useState } from 'react';
import { 
  Box, Typography, Button, Rating, Avatar, Divider, 
  Container, Grid, IconButton, AppBar, Toolbar, Badge,
  ToggleButton, ToggleButtonGroup, LinearProgress, Paper
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

// Sample Data
const product = {
  title: "Premium Wireless Active Noise Cancelling Headphones",
  price: 299.99,
  originalPrice: 399.99,
  description: "Experience pure audio with our latest active noise cancelling technology. Designed for comfort, built for sound. Perfect for your daily commute, office, or long flights.",
  rating: 4.8,
  reviewCount: 1245,
  images: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80"
  ],
  colors: [
    { name: "Matte Black", hex: "#222222" },
    { name: "Silver", hex: "#e0e0e0" },
    { name: "Midnight Blue", hex: "#1a237e" }
  ],
  sizes: ["Standard", "Large Earcups"]
};

const reviews = [
  {
    id: 1,
    author: "Alex Johnson",
    avatar: "https://mui.com/static/images/avatar/1.jpg",
    rating: 5,
    date: "October 12, 2023",
    title: "Best headphones I've ever owned",
    content: "The noise cancellation on these is absolutely incredible. I work in a noisy office and these completely block out the background chatter. Sound quality is crisp with a great bass response."
  },
  {
    id: 2,
    author: "Sarah Smith",
    avatar: "https://mui.com/static/images/avatar/2.jpg",
    rating: 4,
    date: "September 28, 2023",
    title: "Great sound, slightly tight fit",
    content: "I really love the audio quality, especially for classical and jazz music. The only downside is that they can feel a bit tight after wearing them for more than 4 hours."
  },
  {
    id: 3,
    author: "Michael Lee",
    avatar: "https://mui.com/static/images/avatar/3.jpg",
    rating: 5,
    date: "September 15, 2023",
    title: "Battery life is unbelievable",
    content: "I've been using these for two weeks straight on a single charge. The build quality feels premium and the touch controls are very intuitive."
  }
];

const ratingBreakdown = [
  { stars: 5, percentage: 78 },
  { stars: 4, percentage: 15 },
  { stars: 3, percentage: 5 },
  { stars: 2, percentage: 1 },
  { stars: 1, percentage: 1 },
];

export default function ProductLandingPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  const handleSizeChange = (event, newSize) => {
    if (newSize !== null) setSelectedSize(newSize);
  };

  return (
    <Box sx={{ backgroundColor: '#f9fafb', minHeight: '100vh', pb: 10 }}>
      {/* Header */}
      <AppBar position="sticky" color="inherit" elevation={1} sx={{ zIndex: 1100 }}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#111827' }}>
            AuraAudio
          </Typography>
          <IconButton color="inherit">
            <Badge badgeContent={2} color="primary">
              <ShoppingCartIcon sx={{ color: '#374151' }} />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
        <Grid container spacing={6}>
          {/* Left Column: Image Gallery */}
          <Grid item xs={12} md={6}>
            <Box sx={{ position: 'sticky', top: 100 }}>
              {/* Main Image */}
              <Paper 
                elevation={0} 
                sx={{ 
                  borderRadius: 4, 
                  overflow: 'hidden', 
                  mb: 2, 
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb'
                }}
              >
                <Box
                  component="img"
                  src={product.images[selectedImage]}
                  alt="Product"
                  sx={{
                    width: '100%',
                    height: { xs: 300, sm: 400, md: 500 },
                    objectFit: 'cover',
                    display: 'block'
                  }}
                />
              </Paper>

              {/* Thumbnails */}
              <Grid container spacing={2}>
                {product.images.map((img, index) => (
                  <Grid item xs={3} key={index}>
                    <Paper
                      elevation={0}
                      onClick={() => setSelectedImage(index)}
                      sx={{
                        borderRadius: 2,
                        overflow: 'hidden',
                        cursor: 'pointer',
                        border: selectedImage === index ? '2px solid #1976d2' : '2px solid transparent',
                        transition: 'all 0.2s',
                        height: { xs: 60, sm: 80, md: 100 },
                      }}
                    >
                      <Box
                        component="img"
                        src={img}
                        alt={`Thumbnail ${index + 1}`}
                        sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Grid>

          {/* Right Column: Product Details */}
          <Grid item xs={12} md={6}>
            <Box>
              <Typography variant="h4" component="h1" sx={{ fontWeight: 800, color: '#111827', mb: 1 }}>
                {product.title}
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Rating value={product.rating} precision={0.1} readOnly size="small" />
                <Typography variant="body2" sx={{ ml: 1, color: '#4b5563', fontWeight: 500 }}>
                  {product.rating} ({product.reviewCount} reviews)
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'baseline', mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, color: '#111827' }}>
                  ${product.price}
                </Typography>
                <Typography variant="h6" sx={{ ml: 2, textDecoration: 'line-through', color: '#9ca3af' }}>
                  ${product.originalPrice}
                </Typography>
                <Box sx={{ ml: 2, backgroundColor: '#fee2e2', color: '#ef4444', px: 1, py: 0.5, borderRadius: 1, fontSize: '0.875rem', fontWeight: 600 }}>
                  Save ${(product.originalPrice - product.price).toFixed(2)}
                </Box>
              </Box>

              <Typography variant="body1" sx={{ color: '#4b5563', mb: 4, lineHeight: 1.7 }}>
                {product.description}
              </Typography>

              <Divider sx={{ mb: 4 }} />

              {/* Color Selector */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, color: '#111827', mb: 1 }}>
                  Color: <Box component="span" sx={{ color: '#6b7280', fontWeight: 400 }}>{selectedColor}</Box>
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  {product.colors.map((color) => (
                    <Box
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        backgroundColor: color.hex,
                        cursor: 'pointer',
                        border: selectedColor === color.name ? '2px solid #1976d2' : '1px solid #d1d5db',
                        outline: selectedColor === color.name ? '2px solid #fff' : 'none',
                        outlineOffset: '-4px',
                        boxShadow: selectedColor === color.name ? '0 0 0 2px #1976d2' : 'none',
                        transition: 'all 0.2s',
                      }}
                    />
                  ))}
                </Box>
              </Box>

              {/* Size Selector */}
              <Box sx={{ mb: 5 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, color: '#111827', mb: 1 }}>
                  Size
                </Typography>
                <ToggleButtonGroup
                  value={selectedSize}
                  exclusive
                  onChange={handleSizeChange}
                  aria-label="size selection"
                  sx={{ display: 'flex', gap: 2 }}
                >
                  {product.sizes.map((size) => (
                    <ToggleButton 
                      key={size} 
                      value={size} 
                      sx={{ 
                        flex: 1, 
                        border: '1px solid #d1d5db !important',
                        borderRadius: '8px !important',
                        textTransform: 'none',
                        fontWeight: 500,
                        '&.Mui-selected': {
                          backgroundColor: '#f0f9ff',
                          color: '#0369a1',
                          borderColor: '#38bdf8 !important',
                          '&:hover': {
                            backgroundColor: '#e0f2fe'
                          }
                        }
                      }}
                    >
                      {size}
                    </ToggleButton>
                  ))}
                </ToggleButtonGroup>
              </Box>

              {/* Feature Highlights */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <LocalShippingOutlinedIcon sx={{ color: '#10b981', mr: 2 }} />
                  <Typography variant="body2" sx={{ color: '#374151' }}>
                    Free delivery on orders over $50
                  </Typography>
                </Box>
              </Box>

              {/* Sticky Desktop Button Area / Standard Mobile */}
              <Box 
                sx={{ 
                  display: 'flex', 
                  gap: 2,
                  position: { xs: 'fixed', md: 'static' },
                  bottom: { xs: 0, md: 'auto' },
                  left: 0,
                  right: 0,
                  p: { xs: 2, md: 0 },
                  backgroundColor: { xs: '#fff', md: 'transparent' },
                  boxShadow: { xs: '0 -4px 6px -1px rgba(0, 0, 0, 0.1)', md: 'none' },
                  zIndex: 1000,
                  borderTop: { xs: '1px solid #e5e7eb', md: 'none' }
                }}
              >
                <Button 
                  variant="contained" 
                  color="primary" 
                  size="large" 
                  fullWidth 
                  startIcon={<ShoppingCartIcon />}
                  sx={{ 
                    py: 1.5, 
                    fontWeight: 700, 
                    fontSize: '1rem',
                    textTransform: 'none',
                    borderRadius: 2
                  }}
                >
                  Add to Cart
                </Button>
                <Button 
                  variant="outlined"
                  size="large"
                  sx={{ 
                    minWidth: '56px',
                    width: '56px',
                    p: 0,
                    borderRadius: 2,
                    borderColor: '#d1d5db',
                    color: '#4b5563'
                  }}
                >
                  <FavoriteBorderIcon />
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Reviews Section */}
      <Container maxWidth="lg">
        <Divider sx={{ mb: 6 }} />
        
        <Grid container spacing={6}>
          {/* Reviews Summary */}
          <Grid item xs={12} md={4}>
            <Typography variant="h5" sx={{ fontWeight: 800, color: '#111827', mb: 3 }}>
              Customer Reviews
            </Typography>
            
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Rating value={product.rating} precision={0.1} readOnly size="large" />
              <Typography variant="h6" sx={{ ml: 2, fontWeight: 700, color: '#111827' }}>
                {product.rating} out of 5
              </Typography>
            </Box>
            
            <Typography variant="body2" sx={{ color: '#4b5563', mb: 3 }}>
              Based on {product.reviewCount} global ratings
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {ratingBreakdown.map((item) => (
                <Box key={item.stars} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Typography variant="body2" sx={{ minWidth: '40px', color: '#0369a1', fontWeight: 500 }}>
                    {item.stars} star
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={item.percentage} 
                    sx={{ 
                      flexGrow: 1, 
                      height: 8, 
                      borderRadius: 4,
                      backgroundColor: '#e5e7eb',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: '#fbbf24',
                        borderRadius: 4
                      }
                    }} 
                  />
                  <Typography variant="body2" sx={{ minWidth: '35px', textAlign: 'right', color: '#4b5563' }}>
                    {item.percentage}%
                  </Typography>
                </Box>
              ))}
            </Box>
            
            <Button 
              variant="outlined" 
              fullWidth 
              sx={{ 
                mt: 4, 
                textTransform: 'none', 
                fontWeight: 600,
                borderColor: '#d1d5db',
                color: '#111827'
              }}
            >
              Write a Review
            </Button>
          </Grid>

          {/* Reviews List */}
          <Grid item xs={12} md={8}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {reviews.map((review) => (
                <Box key={review.id} sx={{ pb: 4, borderBottom: '1px solid #e5e7eb' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar src={review.avatar} alt={review.author} sx={{ width: 40, height: 40, mr: 2 }} />
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#111827' }}>
                        {review.author}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#6b7280' }}>
                        {review.date}
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Rating value={review.rating} readOnly size="small" sx={{ mb: 1 }} />
                  
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#111827', mb: 1 }}>
                    {review.title}
                  </Typography>
                  
                  <Typography variant="body2" sx={{ color: '#4b5563', lineHeight: 1.6 }}>
                    {review.content}
                  </Typography>
                </Box>
              ))}
              
              <Button 
                endIcon={<KeyboardArrowRightIcon />} 
                sx={{ 
                  alignSelf: 'flex-start', 
                  textTransform: 'none', 
                  fontWeight: 600 
                }}
              >
                See all {product.reviewCount} reviews
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
