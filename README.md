# 👨‍💻 Sagar Kumar Gupta — Personal Portfolio

A modern, responsive, and interactive personal portfolio website built with **Next.js, TypeScript, Tailwind CSS v4, and Motion**.

Designed to showcase my personal information, education, technical skills, projects, achievements, certificates, and professional journey.

🌐 **Deployment Ready:** Vercel

---

## ✨ Features

- 🎨 Modern and responsive UI design
- ⚡ Built with Next.js App Router
- 🔥 TypeScript for type safety
- 💨 Tailwind CSS v4 for styling
- 🎬 Smooth animations and transitions using Motion
- 🖼️ Personal photo gallery
- 🎓 Education and academic achievements
- 📜 Certificates and documents showcase
- 📱 Responsive design for all devices
- 🔍 SEO optimization and sitemap
- 📬 Contact form integration using Resend
- 🔐 Security headers and input validation
- 🚀 Vercel deployment ready

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework |
| React | UI development |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| Motion | Animations |
| Lucide React | Icons |
| Resend | Contact form emails |
| Vercel | Deployment |

---

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Shrawan-Kumar-Gupta/Sagar-Gupta-Portfolio.git
```

### 2. Navigate to the Project Directory

```bash
cd Sagar-Gupta-Portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

---

## 📁 Project Customization

You can personalize the portfolio by editing the following files:

| Content | File Location |
|---|---|
| Personal information | `data/personalInfo.ts` |
| Education and GPA | `data/education.ts` |
| Gallery photos | `data/gallery.ts` |
| Certificates | `data/certificates.ts` |
| Profile photograph | `public/images/profile/profile-placeholder.jpg` |
| Social sharing image | `public/og-image.png` |

### 🖼️ Adding Gallery Photos

1. Copy your images into:

   `public/images/moments/`

2. Add the corresponding entries to:

   `data/gallery.ts`

### 🎓 Adding Certificates

Add your certificates and documents by updating:

`data/certificates.ts`

### 👤 Updating Your Profile Photo

Replace the existing profile image with your photograph while keeping the same filename:

`public/images/profile/profile-placeholder.jpg`

---

## ⚙️ Environment Variables

Create a `.env.local` file in the root directory.

Copy the configuration from `.env.example` and update the values:

```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com

RESEND_API_KEY=your_resend_api_key

CONTACT_TO_EMAIL=your_email@example.com

CONTACT_FROM_EMAIL=your_verified_sender@example.com
```

**Important:** Never expose your API keys or other secrets in client-side code or commit `.env.local` to GitHub.

### 📬 Contact Form Setup

The contact form uses [Resend](https://resend.com/) to send emails.

1. Create a free Resend account.
2. Generate an API key.
3. Configure your sender email.
4. Add the required environment variables.
5. Redeploy your application.

Until configured, the contact form informs visitors that email delivery is not yet available. It does not pretend to send messages.

---

## 🌍 Deployment on Vercel

The easiest way to deploy this portfolio is through [Vercel](https://vercel.com/).

### Deployment Steps

1. Push your project to a GitHub repository.
2. Log in to Vercel.
3. Select **Add New → Project**.
4. Import your GitHub repository.
5. Configure the required environment variables.
6. Click **Deploy**.

### Custom Domain

To connect your own domain:

1. Open your Vercel project.
2. Navigate to **Settings → Domains**.
3. Click **Add**.
4. Enter your domain name.
5. Configure the DNS records provided by Vercel.

---

## 🔍 SEO Configuration

This portfolio includes SEO-related features to improve search engine visibility.

### Google Search Console Setup

1. Visit [Google Search Console](https://search.google.com/search-console).
2. Add your website as a property.
3. Verify domain ownership using a DNS TXT record or HTML tag.
4. Navigate to **Sitemaps**.
5. Submit:

   `https://yourdomain.com/sitemap.xml`

6. Use URL Inspection to request indexing of your homepage.

**Note:** Search ranking depends on several factors, including indexing, competition, backlinks, content quality, and website performance. SEO configuration does not guarantee a particular ranking.

---

## 🔐 Security

The project includes several security measures:

- Security headers
- Content Security Policy (CSP)
- Server-side API handling
- Same-origin contact API checks
- Input validation and length limits
- Honeypot spam protection
- Time-trap spam protection
- Rate limiting
- Plain-text email handling
- No unnecessary exposure of secrets in client-side code

Run the following command periodically to check for vulnerable dependencies:

```bash
npm audit
```

---

## 🧪 Production Checks

Before deploying, run the following commands:

**Build the project:**

```bash
npm run build
```

**Start the production server:**

```bash
npm start
```

**Run lint checks:**

```bash
npm run lint
```

---

## 📌 Important Notes

- Update `sagarkgupta.com.np` before deploying.
- Replace placeholder photographs with your own images.
- Update personal information and social media links.
- Configure Resend before expecting the contact form to deliver emails.
- Remove any personal phone numbers or addresses you do not want publicly visible.
- Keep all API keys and secrets private.

---

## 👨‍💻 About Me

**Shrawan Kumar Gupta**

An aspiring software developer passionate about web development, modern technologies, creative UI design, and building meaningful digital experiences.

This portfolio represents my skills, education, projects, achievements, and journey as a developer.

---

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!

**Thank you for visiting my portfolio repository!** 🚀
