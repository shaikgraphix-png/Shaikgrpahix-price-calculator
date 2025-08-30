# ShaikGraphix Calculator Suite

A comprehensive calculator for sticker and visiting card pricing with integrated order management and WhatsApp integration.

## Features

### Sticker Calculator (`index.html`)
- Calculate sticker layout and pricing
- Support for different paper formats (Artsticker, Synthetic, Transparent)
- Unit conversion (mm/inches)
- Spacing configuration
- Design file options
- Real-time cost breakdown

### Visiting Card Calculator (`visiting-card.html`)
- Calculate visiting card layout and pricing
- Support for different paper types (Art Board, Linen, Metallic)
- Single/Double-sided printing options
- Design file options
- Real-time cost breakdown

### Order Management System
- **Place Order Button**: Appears after price calculation
- **Order Form** (`order-form.html`): Collects customer information
  - Customer name
  - Phone number
  - Delivery address
  - Additional notes (optional)
- **WhatsApp Integration**: Automatically generates and sends order details via WhatsApp

## How to Use

1. **Start with Landing Page** (`landing.html`): Choose between Sticker or Visiting Card calculator
2. **Calculate Pricing**: Enter your specifications and click "Calculate"
3. **Place Order**: Click the "Place Order" button that appears after calculation
4. **Fill Order Form**: Complete customer information
5. **WhatsApp Integration**: Form automatically redirects to WhatsApp with pre-filled order details

## File Structure

```
├── index.html              # Sticker calculator
├── visiting-card.html      # Visiting card calculator
├── order-form.html         # Order form with WhatsApp integration
├── landing.html            # Landing page
├── app.js                  # Sticker calculator logic
├── style.css               # Shared styles
├── assets/
│   ├── logo.png           # Company logo
│   └── logo.svg           # Fallback logo
└── README.md              # This file
```

## WhatsApp Integration

The order form automatically generates a formatted WhatsApp message containing:
- Customer details (name, phone, address)
- Complete order specifications
- Pricing breakdown
- Additional notes

**Important**: Update the WhatsApp number in `order-form.html` (line ~200) with your actual business WhatsApp number.

## Technical Details

- **Frontend**: Pure HTML, CSS, JavaScript
- **No Backend Required**: All calculations done client-side
- **Responsive Design**: Works on desktop and mobile devices
- **WhatsApp API**: Uses `wa.me` links for direct WhatsApp integration

## Customization

### Update WhatsApp Number
In `order-form.html`, find this line and replace with your number:
```javascript
const whatsappNumber = '919876543210'; // Replace with your actual WhatsApp number
```

### Modify Pricing
Update pricing in the respective calculator files:
- Sticker pricing: `index.html` (paper format options)
- Visiting card pricing: `visiting-card.html` (paper format options)

### Add New Products
1. Create new calculator page
2. Add order button functionality
3. Update landing page with new option
4. Modify order form to handle new product type

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is proprietary to ShaikGraphix.
