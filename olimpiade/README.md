# 🌲 TENSAILICIOUS 2026 - Website Resmi

**Tema: Magical Forest (Hutan Magis)**

Website resmi TENSAILICIOUS 2026, sebuah kompetisi akademik dan non-akademik dua tingkat yang menggabungkan Tensai 15th (akademik) dan Tenlicious 12th (talenta/non-akademik).

## 📋 Struktur Proyek

```
olimpiade/
├── index.html              # 🏠 Halaman Utama - Gerbang Masuk Hutan
├── tensai.html             # 📚 TENSAI 15th - Perpustakaan Kuno (Akademik)
├── tenlicious.html         # 🎨 TENLICIOUS 12th - Tanah Lapang Kreativitas (Non-Akademik)
├── schedule.html           # 🗺️ Jadwal & Lokasi - Peta Mistis
├── register.html           # 📝 Registrasi - Altar Sumpah
├── test-form.html          # 🧪 Testing Form (untuk verifikasi)
├── css/
│   └── styles.css          # Stylesheet utama dengan tema Magical Forest
├── js/
│   └── script.js           # JavaScript interaktif (form, navigasi, animasi)
├── assets/                 # Folder untuk gambar dan media (opsional)
└── README.md               # File dokumentasi ini
├── medals.html         # Medal tally page
├── css/
│   └── styles.css      # Responsive styling
├── js/
│   └── script.js       # Interactive functionality
├── assets/             # Images and media (placeholder)
└── README.md          # Project documentation
```

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables and Grid/Flexbox
- **JavaScript (Vanilla)**: DOM manipulation and interactivity
- **Responsive Design**: Mobile-first approach

## Features Breakdown

### Home Page (index.html)
- Hero section with call-to-action
- Highlights of major Olympic sports
- Key statistics (events, countries, athletes, days)
- Upcoming events this week

### Events Page (events.html)
- Filter events by category (Track & Field, Swimming, Team Sports, Gymnastics)
- Browse 328 Olympic events
- Event details including schedule

### Athletes Page (athletes.html)
- Search athletes by name or sport
- View featured Olympic athletes
- Display athlete achievements and medals

### Medal Tally (medals.html)
- Complete medal standings
- Sort by total medals, gold medals, or country name
- Key statistics about medal distribution

## How to Run

1. Open the project in VS Code
2. Use the Live Server extension to run locally:
   - Right-click on `index.html`
   - Select "Open with Live Server"
3. Or use Python's built-in server:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000/olimpiade/`

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## CSS Variables

The design uses CSS custom properties for easy theming:

```css
--primary-color: #1f2937
--secondary-color: #3b82f6
--accent-color: #fbbf24
--text-color: #1f2937
--light-bg: #f3f4f6
--white: #ffffff
```

## JavaScript Functionality

- **Event Filtering**: Filter Olympic events by category
- **Athlete Search**: Real-time search for athletes
- **Medal Sorting**: Sort medal standings by different criteria
- **Smooth Animations**: Intersection Observer for scroll animations
- **Navigation**: Active link highlighting based on current page

## Responsive Breakpoints

- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: Below 768px
- Small Mobile: Below 480px

## Future Enhancements

- Add event detail pages
- Implement athlete profiles
- Add event schedule with live countdown
- Include video highlights
- Add social media integration
- Backend integration for dynamic data
- User authentication and favorites

## License

This project is open source and available under the MIT License.

## Author

Created for showcasing modern web development practices with vanilla HTML, CSS, and JavaScript.
