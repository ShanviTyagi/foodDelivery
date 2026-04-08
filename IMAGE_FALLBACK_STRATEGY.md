# 🖼️ Image Fallback Strategy

## Problem
The Food Delivery app was showing broken image URLs like `https://via.placeholder.com/300?text=...` when MongoDB data didn't contain valid image URLs.

## Solution: Multi-Layer Fallback Strategy

### Layer 1: Home.js (Data Extraction)
- Checks multiple image field names: `img`, `image`, `imgUrl`, `imageUrl`, `url`, `photo`, `picture`
- Validates that the URL is actually a valid web URL or path (starts with `http`, `/`, or `images`)
- Returns `null` if no valid image URL found to trigger the next layer

### Layer 2: Home.js (Category-Based Fallback)
```javascript
const fallbackImage = () => {
  const lookup = filterItems.name.toLowerCase()
  if (lookup.includes('burger')) return burgerImg
  if (lookup.includes('pizza')) return pizzaImg
  if (lookup.includes('biryani')) return biryaniImg
  return defaultImg
}
```
- Uses local imported images for common food categories
- Prevents blank images from showing

### Layer 3: Card.js (Final Fallback)
```javascript
const resolveImgSrc = (value) => {
  // 1. Handle arrays - take first element
  if (Array.isArray(value)) { value = value[0]; }
  
  // 2. Handle empty values
  if (!value || value.trim() === '') return "/images/placeholder.svg"
  
  // 3. Handle valid URLs
  if (value.startsWith("http") || value.startsWith("/") || value.startsWith("data:")) return value
  
  // 4. Handle relative paths
  if (value.startsWith("images/")) return `/${value}`
  
  // 5. Final fallback: treat as filename
  return `/images/${value}`
}
```
- `resolveImgSrc` ensures all image sources are properly formatted
- Returns `/images/placeholder.svg` if nothing else works

## Image Loading Flow

```
MongoDB Image URL
    ↓
Home.js validates & extracts
    ↓
If valid → Pass to Card ✓
If null → Use category-based fallback (burger/pizza/biryani images)
    ↓
Card.js resolveImgSrc normalizes the URL
    ↓
Finally rendered as <img src={imgSrc} />
```

## Result
✅ Users always see an image - never a blank space or broken image icon
✅ MongoDB images display when available
✅ Category-based local images when MongoDB URLs are missing
✅ Placeholder SVG as last resort

