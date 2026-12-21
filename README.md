# Translate Together

MASTER PROMPT

1. Product Overview

Product Name: LingoFlow

Tagline: Translate together, deliver faster

Target Audience:
Freelance translators, small translation teams, localization agencies, and startups managing multilingual content

Problem it solves:
Translators currently rely on scattered tools (docs, chats, emails), leading to inefficient collaboration, version confusion, and slow client approvals. LingoFlow provides a unified platform for real-time collaboration, AI-assisted translation, and seamless client approval workflows.

2. Core Features (MVP Focused)

Real-time Collaborative Editor
Multi-user document editing with live updates and cursor presence

AI Translation Suggestions
Inline AI-powered suggestions with accept/edit/reject options

Client Review & Approval Workflow
Shareable link for clients to comment and approve translations

Project & Document Management
Create, organize, and manage translation projects and files

3. Pages Required

Landing Page

Hero section with product value

Features overview

How it works section

Pricing preview

Call-to-action

Login / Signup Page

Email/password authentication

Simple and clean UI

Dashboard

Project list view

Create new project

Open document editor

View collaboration activity

4. UI/UX Design Instructions

Use a modern SaaS design style

Clean, minimal layout with good spacing

Use soft gradients (blue/purple tones)

Rounded corners, subtle shadows

Hero Section Description:

Headline: “Collaborative Translation, Powered by AI”

Subtext explaining speed and simplicity

CTA button: “Start Free”

Visual: collaborative document UI or global translation concept

Include Dark Mode support

Responsive design for desktop and mobile

5. Functional Requirements

Signup Form Fields:

Full Name

Email Address

Password

Confirm Password

Login Form Fields:

Email

Password

Dashboard Functionality:

Display list of projects (name, language, status)

Button to create new project

Basic editor page (text area for source & translated text)

Show AI suggestion placeholder text

Allow simple “Approve” button for documents

Data Handling:

Store user data (name, email, password placeholder)

Store projects (title, language, status)

Store document content (source + translated text)

Prepare structure for backend integration

6. Tech Stack

React (Vite)

Tailwind CSS

Placeholder setup for Supabase integration (auth + database)

7. Output Instructions

Build a working frontend application

Use clean and organized folder structure

Create reusable components (Navbar, Cards, Forms, Editor)

Ensure responsive design

Keep code readable and scalable

Make it ready for deployment

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://lingoflow-collaborate-ai.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/2a0011c8-1a53-4527-90c4-aa56a29e738a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
