---
title: "Using TypeScript in Content Collections"
description: "How to prevent broken builds and missing metadata in your Markdown files."
pubDate: 2026-06-10
tags: ["TypeScript", "Astro"]
---

One of the biggest pain points in static site generators is managing frontmatter data. A typo in a date or a missing title can break the entire build.

Astro solves this with Content Collections and Zod.

## Defining a Schema

You define a schema in `content.config.ts`. Astro then validates every Markdown file against this schema.

If you forget the `pubDate`, the build fails immediately in development, saving you from pushing broken code to production. It is type safety for your content.