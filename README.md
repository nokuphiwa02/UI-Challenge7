# UI-Challenge7
<img src="https://socialify.git.ci/nokuphiwa02/UI-Challenge7/image?language=1&owner=1&name=1&stargazers=1&theme=Light" alt="UI-Challenge7" width="640" height="320" />

Modern Furniture is a front-end website project for a furniture store. It presents a furniture brand through a landing page with promotional content, furniture imagery, information about the store, and contact details.

The project was built to practise creating a component-based user interface with React and TypeScript, styling reusable components, and applying responsive CSS layouts.

Live website: https://modern-furniture-mu.vercel.app
GitHub repository: https://github.com/nokuphiwa02/UI-Challenge7

## Table of Contents
- Project Overview
- Features and Sections
- Technology Stack
- Project Structure
- Getting Started
- Available Scripts
- Styling and Responsiveness
- Current Scope
- Future Improvements
- Author

## Project Overview
The purpose of Modern Furniture is to provide a clean and welcoming online presence for a furniture business. The page introduces the store, highlights its furniture style, explains why customers may choose the business, and provides navigation and contact information.

The application is a client-side user interface. It does not currently include a server, database, checkout process, or product-management system.

## Features and Sections
The application is organised into reusable React components:

Navbar:	Displays the ModernFurniture brand name, navigation links, and icon graphics.

Hero :	Introduces the furniture store with a large background image, welcome message, and Shop Now button.

Decoration:	Presents the “Styles Meet Comfort” message with a chair image and supporting description.

ImageSection :	Displays the “Why Choose Us” content alongside a furniture/design image.

BottomSection :	Displays an additional furniture image near the bottom of the page.

Footer:	Contains the store description, quick-link labels, social media images, email address, and telephone number.


The page uses locally stored image assets from src/assets.

## Technology Stack
- React — building the user interface with reusable components.
- TypeScript — adding static typing to the application.
- Vite — development server and production build tooling.
- CSS and CSS Modules — styling layouts and individual components.
- Git and GitHub — source control and repository hosting.
- Vercel — hosting the published website.

## Project Structure
UI-Challenge7/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── chair.jpg
│   │   ├── design.jpg
│   │   ├── furniture.jpg
│   │   ├── table.png
│   │   ├── facebook.png
│   │   ├── Instagram.jpg
│   │   ├── Tiktok.jpg
│   │   └── Twitter.jpg
│   ├── components/
│   │   ├── BottomSection/
│   │   │   ├── BottomSection.tsx
│   │   │   └── BottomSection.module.css
│   │   ├── Footer/
│   │   │   ├── Footer.tsx
│   │   │   └── Footer.module.css
│   │   └── Text/
│   │       ├── ContentContainer.tsx
│   │       ├── Text.tsx
│   │       ├── Text.css
│   │       ├── Decoration/
│   │       ├── Hero/
│   │       ├── ImageSection/
│   │       └── Navbar/
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts

## Getting Started
## Prerequisites

Install the following before running the project:
- Node.js (a current version compatible with the installed Vite release)
- npm (included with Node.js)
- Git, if you want to clone the repository

1. Clone the repository
git clone https://github.com/nokuphiwa02/UI-Challenge7.git

2. Open the project folder
cd UI-Challenge7

3. Install dependencies
npm install

4. Start the development server
npm run dev

Vite will display a local URL in the terminal. Open that URL in your browser to view the application.

## Available Scripts

npm run dev	:Starts the local Vite development server.
npm run build: Creates an optimised production build in the dist folder.
npm run preview	: Serves the production build locally for preview.
npm run lint: Runs ESLint to check the project files.


## Styling and Responsiveness
The project uses regular CSS and CSS Modules. Component-specific styles are kept alongside their components, for example Hero.module.css and Footer.module.css.

Media queries are used in several component stylesheets to adjust layouts at smaller screen widths. The interface is intended to be viewed on desktop, tablet, and mobile screens. The layout should be checked at different viewport sizes during development.
Current Scope
This project currently focuses on the presentation layer and the furniture-store landing-page experience.

Some interface elements are visual placeholders and may need further implementation. For example:
- Navigation links need to be connected to the correct page sections or routes.
- The Shop Now, View More, Browse Now, and Buy Now buttons need their intended navigation or actions.
- Search and social media icons need to be connected to working functionality or external destinations.
- There is currently no product catalogue, cart, checkout, authentication, backend API, or database.

## Future Improvements
Possible next steps for the project include:
1. Add a furniture product catalogue with product cards and details.
2. Connect navigation links to the correct sections.
3. Implement search and product filtering.
4. Add a shopping cart and checkout flow.
5. Make social media icons open the store's official social pages.
6. Improve accessibility with clear focus states, descriptive labels, and keyboard-friendly navigation.
7. Review and test the layout across common desktop, tablet, and mobile screen sizes.

## Author
## Nokuphiwa Shange
- GitHub: https://github.com/nokuphiwa02
- Project repository: https://github.com/nokuphiwa02/UI-Challenge7
- Live website: https://modern-furniture-mu.vercel.app