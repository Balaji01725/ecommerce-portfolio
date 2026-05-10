# BM Store — Full-Stack eCommerce Portfolio

A production-ready eCommerce web application built to showcase full-stack MERN development skills.
Features authentication, product management, cart system, WhatsApp + email order integration, and an admin panel.

## 🚀 Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion
- **Routing**: React Router v6
- **State**: React hooks + localStorage
- **Icons**: Lucide React
- **Email**: EmailJS
- **Fonts**: Playfair Display, DM Sans, JetBrains Mono

## 🏁 Quick Start

```bash
# Clone the repo
git clone https://github.com/your-username/ecommerce-portfolio.git
cd ecommerce-portfolio

# Install dependencies
npm install

# Set up environment variables
cp .env.local .env.local
# Edit .env.local with your EmailJS credentials

# Start dev server
npm run dev
```

## 🔑 Demo Login

```
Email:    balajimaharajan017@gmail.com
Password: admin123
```

## 📧 EmailJS Setup

1. Create an account at [emailjs.com](https://www.emailjs.com/)
2. Add an Email Service (Gmail recommended)
3. Create an Email Template with these variables:
   - `{{customer_name}}`, `{{customer_email}}`, `{{customer_phone}}`
   - `{{customer_address}}`, `{{order_items}}`, `{{order_total}}`, `{{order_number}}`
4. Copy your Service ID, Template ID, and Public Key into `.env.local`

## 🌐 Vercel Deployment

```bash
# Build for production
npm run build

# Deploy to Vercel
vercel --prod
```

Add these environment variables in Vercel dashboard:
- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

## ✨ Features

- 🔐 Login with hardcoded credentials
- 🛍️ Product listing with search & filter
- 🛒 Cart with quantity controls (localStorage)
- 💳 Checkout with WhatsApp + Email order
- 🛠️ Admin panel to add/delete products
- 👤 About page with skills & testimonials
- 🎯 Services page
- 📱 Fully responsive mobile-first design
- 🎨 Smooth Framer Motion animations

## 📂 Project Structure

```
src/
├── pages/          # Route-level components
├── components/     # Reusable UI components
├── data/           # Static product data
└── utils/          # Helper functions (cart, email, WhatsApp)
```

## 👨‍💻 Developer

**Balaji Maharajan**  
📧 balajimaharajan017@gmail.com  
🐙 [GitHub](https://github.com)  
💼 [LinkedIn](https://linkedin.com)
