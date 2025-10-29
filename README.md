# L.U.M.I.A - Liability & Underwriting Management Insurance Assistant

A comprehensive web-based insurance assessment tool designed for insurance professionals to manage client information, calculate assets, assess liability risks, and generate coverage recommendations.

## 🚀 Features

### Core Functionality
- **Client Management**: Add, update, and manage client profiles
- **Asset Calculator**: Calculate total assets including real estate and personal property
- **Liability Assessment**: Evaluate risk factors and determine appropriate coverage levels
- **Coverage Recommendations**: Generate personalized insurance coverage suggestions
- **Dashboard**: Overview of all clients and their coverage status

### User Interface
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Professional Styling**: Clean, modern interface with insurance industry colors
- **Easy Navigation**: Intuitive single-page application with tab-based navigation
- **Real-time Updates**: Immediate feedback and results display

## 📋 System Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- No server required - runs entirely in the browser

## 🛠️ Installation & Setup

### Option 1: GitHub Pages (Recommended)
1. Create a new GitHub repository
2. Upload the following files to your repository:
   - `index.html`
   - `script.js`
   - `styles.css`
3. Enable GitHub Pages in repository settings
4. Access your app via the provided GitHub Pages URL

### Option 2: Local Development
1. Download all files to a local directory
2. Open `index.html` in your web browser
3. The application will run locally with all functionality

## 📖 How to Use

### 1. Getting Started
- The app opens to a welcome page with feature overview
- Use the navigation menu to access different sections
- All data is saved locally in your browser (localStorage)

### 2. Adding New Clients
1. Navigate to "New Client" page
2. Fill in client information:
   - Personal details (name, email, phone, address)
   - Property information (value, type, age)
   - Risk factors (claims history, safety features)
3. Click "Save Client" to store the information

### 3. Managing Current Clients
1. Go to "Current Client" page
2. Select a client from the dropdown
3. View current information and edit as needed
4. Update any fields and save changes

### 4. Asset Calculator
1. Navigate to "Asset Calculator"
2. Enter values for:
   - Real estate (primary residence, additional properties)
   - Personal property (vehicles, jewelry, electronics, etc.)
3. Click "Calculate Total Assets" to see summary

### 5. Liability Assessment
1. Access "Liability Assessment" page
2. Select risk factors:
   - Property type (low/medium/high risk)
   - Claims history
   - Property age
   - Safety features score
3. Submit to receive risk assessment and recommendations

### 6. Coverage Recommendations
1. Go to "Coverage Recommendations"
2. Select a client
3. Generate personalized coverage suggestions including:
   - Property coverage amounts
   - Liability coverage levels
   - Additional coverage options
   - Estimated annual premium

### 7. Dashboard Overview
1. Visit the "Dashboard" page
2. View statistics:
   - Total number of clients
   - Combined property value
   - High-risk client count
3. Browse client cards with key information

## 💾 Data Storage

- All client data is stored locally in your browser's localStorage
- Data persists between sessions
- No server or database required
- To clear all data, use browser's localStorage clearing functionality

## 🎨 Customization

### Colors and Branding
The application uses CSS custom properties (variables) for easy theming:
- Primary blue: `--primary-blue`
- Neutral colors: `--neutral-50` through `--neutral-900`
- Status colors: success, warning, error indicators

### Adding Features
The modular JavaScript structure allows easy addition of:
- New form fields
- Additional calculations
- Enhanced reporting features
- Integration with external APIs

## 🔧 Technical Details

### File Structure
```
lumia-fresh/
├── index.html      # Main application file
├── script.js       # JavaScript functionality
├── styles.css      # CSS styling
└── README.md       # Documentation
```

### Browser Compatibility
- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

### Dependencies
- Font Awesome 6.0.0 (for icons)
- No other external dependencies required

## 🛡️ Security & Privacy

- All data is stored locally in your browser
- No data is transmitted to external servers
- No personal information is collected or tracked
- Suitable for sensitive client information

## 📱 Mobile Support

The application is fully responsive and optimized for:
- Smartphones (iOS and Android)
- Tablets (iPad and Android tablets)
- Desktop computers
- Touch-friendly interface for mobile users

## 🔄 Updates & Maintenance

To update the application:
1. Download the latest version files
2. Replace existing files in your repository
3. GitHub Pages will automatically update
4. All client data is preserved

## 🆘 Troubleshooting

### Common Issues

**Data not saving?**
- Ensure JavaScript is enabled in your browser
- Check if localStorage is available
- Try refreshing the page

**Navigation not working?**
- Clear browser cache
- Ensure all files are uploaded correctly
- Check browser console for errors

**Mobile layout issues?**
- Refresh the page
- Ensure you're using a modern browser
- Try landscape orientation for better form layout

### Browser Console Errors
Press F12 to open developer tools and check the Console tab for any error messages.

## 📞 Support

For technical support or feature requests:
1. Check this README for common solutions
2. Review the browser console for error messages
3. Ensure all files are properly uploaded

## 📄 License

This project is provided as-is for insurance professionals. Feel free to modify and customize for your specific needs.

---

**L.U.M.I.A** - Making insurance assessment professional, efficient, and user-friendly.