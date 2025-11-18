# Quick Start Guide

## 🚀 Getting Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open Your Browser
Visit [http://localhost:3000](http://localhost:3000)

## 📦 What's Included

✅ Complete Next.js 14 project with App Router
✅ Bootstrap 5 styling
✅ All pages and components
✅ API routes for contact forms
✅ Sample data for therapists, services, locations, and blog posts
✅ Responsive design
✅ SEO optimized

## 🎨 Customization

### Update Brand Information
1. Edit `app/layout.js` - Change site title and description
2. Edit `components/Navbar.js` - Change clinic name
3. Edit `components/Footer.js` - Update contact information

### Update Content
- **Therapists:** Edit `data/therapists.js`
- **Services:** Edit `data/services.js`
- **Locations:** Edit `data/locations.js`
- **Blog Posts:** Edit `data/blog.js`
- **Testimonials:** Edit `data/testimonials.js`
- **FAQs:** Edit `data/faqs.js`

### Change Colors
Edit `app/globals.css` and update CSS variables:
```css
:root {
  --primary-color: #2563eb;
  --secondary-color: #0ea5e9;
  --accent-color: #8b5cf6;
}
```

## 🌐 Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

That's it! Your site will be live in minutes.

## 📧 Enable Email Notifications (Optional)

1. Sign up for [SendGrid](https://sendgrid.com) or [Resend](https://resend.com)
2. Get your API key
3. Create `.env.local` file:
   ```
   SENDGRID_API_KEY=your_key_here
   ```
4. Uncomment email code in `app/api/contact/route.js`

## 🎯 Next Steps

- Replace placeholder images with real photos
- Update all content with your actual information
- Add your logo to the navbar
- Configure email service for contact forms
- Set up Google Analytics (optional)
- Add your domain to Vercel

## 📚 Need Help?

Check the main `README.md` for detailed documentation.

