# Astro SEO Blog

A high performance, content focused blogging platform built with Astro and Tailwind CSS. This project was engineered to demonstrate modern web development practices, prioritizing search engine optimization, zero JavaScript architecture by default, and a flawless user experience.

## Table of Contents
1. [Core Features](#core-features)
2. [Technical Architecture](#technical-architecture)
3. [SEO Strategy](#seo-strategy)
4. [Project Structure](#project-structure)
5. [Getting Started](#getting-started)
6. [Future Roadmap](#future-roadmap)

## Core Features

- **Content Collections:** Utilizing Astro's built in Content Layer API and Zod for type safe Markdown management.
- **Dynamic Routing:** Automatically generating static pages for every blog post using `getStaticPaths`.
- **Auto Generated Table of Contents:** Extracting H2 and H3 headings from Markdown to create a clickable sidebar.
- **Reading Time Calculation:** Dynamically calculating reading time based on word count.
- **Dark and Light Mode:** Seamless theme switching with local storage persistence.
- **Syntax Highlighting:** Beautiful code blocks powered by Shiki with the GitHub Dark theme.
- **Responsive Design:** Fully responsive layout built with Tailwind CSS utility classes.

## Technical Architecture

This project follows the **Islands Architecture** philosophy. The entire website is statically generated at build time into pure HTML and CSS. Zero client side JavaScript is shipped unless strictly necessary, such as the theme toggle button or the back to top button.

### Data Flow
Markdown files are stored in `src/content/blog`. The `content.config.ts` file validates the frontmatter against a strict schema. Astro then compiles these files into static HTML routes at `/blog/[slug]`.

## SEO Strategy

This blog is built from the ground up for search engines.

- **Dynamic Meta Tags:** Every page generates unique Open Graph and Twitter Card meta tags for better social sharing.
- **XML Sitemap:** Automatically generated via `@astrojs/sitemap` to help Google crawl the site efficiently.
- **RSS Feed:** A dynamic RSS feed is generated at `/rss.xml` using `@astrojs/rss` for readers to subscribe.
- **Semantic HTML:** Proper heading hierarchies and accessible landmarks are used throughout the site.

## Project Structure

```text
astro-blog-seo/
├── public/                 # Static assets (favicons, images)
├── src/
│   ├── components/         # Reusable UI components (Header, Footer, ThemeToggle)
│   ├── content/            # Markdown blog posts
│   ├── layouts/            # BaseLayout with SEO meta tags
│   ├── pages/              # File based routing
│   │   ├── blog/           # Blog listing and dynamic post routes
│   │   ├── 404.astro       # Custom error page
│   │   ├── index.astro     # Home page
│   │   └── rss.xml.js      # RSS feed generator
│   ├── styles/             # Global CSS and Tailwind configuration
│   └── content.config.ts   # Zod schema for content collections
└── astro.config.mjs        # Astro, Tailwind, and Sitemap configuration

Getting Started
Prerequisites
Node.js v22.23.4 or higher

npm

Installation
Clone the repository

bash
git clone https://github.com/your-username/astro-blog-seo.git
Install dependencies

bash
npm install
Start the development server

bash
npm run dev
Open your browser and navigate to http://localhost:4321

Future Roadmap
This project is currently a frontend only static site. The next phase of development will focus on:

Integrating a Headless CMS like Sanity or Strapi for easier content management.

Adding a comment system using Giscus or Utterances.

Implementing client side fuzzy search with Fuse.js.


