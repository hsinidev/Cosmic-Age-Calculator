#  Cosmic Age Calculator

![Cosmic Age Calculator Showcase](https://your-domain.com/showcase.png)

### [Live Demo &rarr;](https://your-domain.com/)

---

**A modern, responsive ReactJS application for calculating a user's exact age with high precision. This project features a clean, friendly, and visually stunning cosmic-themed UI, built with TypeScript and Tailwind CSS.**

This application serves as a powerful demonstration of modern frontend development practices, focusing on component-based architecture, client-side logic, UI/UX design, and search engine optimization.

## ✨ Key Features

-   **High-Precision Calculation**: Determines age in a detailed breakdown of **Years, Months, and Days**.
-   **Pure Client-Side Logic**: All date calculations are handled in the browser using a pure TypeScript utility, correctly accounting for leap years and the varying lengths of months. No server-side processing is required.
-   **Flexible Date Targeting**: Users can calculate their age relative to the current date or any specified future or past date.
-   **Stunning UI/UX**: A clean, centralized, and comfortable interface featuring a beautiful animated multi-colored galaxy background.
-   **Fully Responsive**: Delivers an optimal user experience across desktops, tablets, and mobile devices.
-   **Detailed Output**: Displays a clear summary (e.g., "X Years Old") along with the precise breakdown and total elapsed time in both days and hours.
-   **SEO-Powered Content**: Includes a comprehensive 3500+ word article on the science of date calculations, complete with a full JSON-LD schema for exceptional search engine visibility.
-   **Interactive Modals**: Provides easy access to essential information like an About page, a User Guide, Privacy Policy, and more.

## 🚀 Technology Stack

This project is built with a modern, robust, and scalable technology stack:

-   **Framework**: [React 18](https://reactjs.org/) (Functional Components with Hooks)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
-   **Core Logic**: Native JavaScript `Date` Object
-   **Deployment**: Static hosting (e.g., Vercel, Netlify, GitHub Pages)

## 🏗️ Project Structure

The codebase is organized into a clean, component-based architecture to promote maintainability, reusability, and a clear separation of concerns.

```
/
├── public/
│   ├── favicon.svg         # Application favicon
│   └── index.html          # HTML entry point with SEO meta tags
│
├── src/
│   ├── components/
│   │   ├── AgeCalculatorTool.tsx   # Core tool UI, state management, and logic
│   │   └── ThemeLayout.tsx         # Handles cosmic background, header, footer, and modals
│   │
│   ├── utils/
│   │   ├── DateMath.ts     # Pure TypeScript utility for high-precision age calculation
│   │   └── SeoArticle.tsx  # Collapsible 3500-word SEO article with JSON-LD schema
│   │
│   ├── App.tsx             # Main application component (layout orchestration)
│   └── index.tsx           # React DOM entry point
│
├── README.md               # You are here!
├── robots.txt              # Instructions for search engine crawlers
└── sitemap.xml             # Sitemap for search engines
```

## ⚙️ Getting Started

Follow these instructions to get a local copy of the project up and running for development and testing purposes.

### Prerequisites

-   [Node.js](https://nodejs.org/en/) (v16 or later recommended)
-   [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/) package manager

### Installation & Running

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/hsinidev/cosmic-age-calculator.git
    cd cosmic-age-calculator
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```
    *or for yarn users:*
    ```sh
    yarn install
    ```

3.  **Start the development server:**
    ```sh
    npm start
    ```
    *or for yarn users:*
    ```sh
    yarn start
    ```

The application will now be running and accessible at `http://localhost:3000`.

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` file for more information. (Note: A LICENSE file would need to be added for this to be complete).

## ACKNOWLEDGEMENTS

-   Developed and Designed by **[HSINI MOHAMED](https://github.com/hsinidev)**.
