# Healing Minds Therapy Clinic Website

A professional, modern therapy clinic landing website built with Next.js 14, Bootstrap 5, and JavaScript. Designed for easy deployment on Vercel.

## Features

- 🏠 **Homepage** with hero section, services, therapists, testimonials, and FAQ
- 👥 **Therapist Directory** with filtering and individual profile pages
- 🎯 **Service Pages** for each therapy service offered
- 📍 **Location Pages** for multiple clinic locations
- 📝 **Blog Section** with SEO-optimized articles
- 📧 **Contact Form** with API integration
- 📱 **Fully Responsive** design using Bootstrap 5
- ⚡ **Fast Performance** with Next.js 14 App Router
- 🔍 **SEO Optimized** with metadata and OpenGraph tags

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Bootstrap 5.3
- **Language:** JavaScript
- **Icons:** Lucide React
- **Deployment:** Vercel (ready)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── api/              # API routes
│   ├── blog/             # Blog pages
│   ├── contact/          # Contact page
│   ├── locations/        # Location pages
│   ├── services/         # Service pages
│   ├── therapists/       # Therapist pages
│   ├── layout.js         # Root layout
│   ├── page.js           # Homepage
│   └── globals.css       # Global styles
├── components/           # React components
├── data/                 # Static data files
└── public/               # Static assets
```

## Configuration

### Environment Variables

Create a `.env.local` file for production:

```env
# Email service (optional - for contact form)
SENDGRID_API_KEY=your_sendgrid_key
# or
RESEND_API_KEY=your_resend_key

# Database (optional - if using Supabase/Firebase)
DATABASE_URL=your_database_url
```

### Customization

1. **Branding:** Update colors in `app/globals.css`
2. **Content:** Edit data files in `data/` directory
3. **Therapists:** Add/remove therapists in `data/therapists.js`
4. **Services:** Modify services in `data/services.js`
5. **Locations:** Update locations in `data/locations.js`

## Deployment on Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Vercel will automatically detect Next.js
4. Add environment variables if needed
5. Deploy!

The site will be live at `your-project.vercel.app`

## API Routes

### POST /api/contact
Handles contact form submissions.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "123-456-7890",
  "service": "individual-therapy",
  "message": "I'd like to learn more..."
}
```

### POST /api/booking-request
Handles appointment booking requests.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "123-456-7890",
  "service": "individual-therapy",
  "therapist": "sarah-johnson",
  "preferredTime": "Weekday mornings",
  "message": "I prefer morning appointments"
}
```

## Email Integration (Optional)

To enable email notifications, uncomment the email service code in the API routes and add your API key to environment variables.

Recommended services:
- **SendGrid** - Free tier: 100 emails/day
- **Resend** - Free tier: 3,000 emails/month
- **Nodemailer** - For custom SMTP

## Customization Guide

### Changing Colors

Edit `app/globals.css`:
```css
:root {
  --primary-color: #2563eb;    /* Main brand color */
  --secondary-color: #0ea5e9;  /* Secondary color */
  --accent-color: #8b5cf6;     /* Accent color */
}
```

### Adding New Pages

1. Create a new folder in `app/`
2. Add a `page.js` file
3. Update navigation in `components/Navbar.js`

### Adding New Components

1. Create component file in `components/`
2. Import and use in your pages

## SEO Optimization

- All pages include proper metadata
- OpenGraph tags for social sharing
- Semantic HTML structure
- Fast loading times
- Mobile-friendly design

## Support

For issues or questions, please open an issue on GitHub.

## License

This project is open source and available under the MIT License.

