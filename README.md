# 🍳 Recipe Card

A modern, interactive recipe card application built with React and Vite. Browse through a collection of delicious recipes with detailed information about ingredients, cooking time, difficulty levels, and dietary tags.

## ✨ Features

- **Beautiful Recipe Cards**: Display recipes with images, descriptions, and detailed information
- **Ingredient Lists**: View all ingredients needed for each recipe
- **Difficulty Levels**: Quick visual indicator of recipe difficulty (Easy, Medium, Hard) with color coding
- **Cooking Time**: Know exactly how long each recipe takes to prepare
- **Dietary Tags**: Filter recipes by dietary preferences (Vegetarian, Vegan, Dairy-Free, Gluten-Free)
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Error Handling**: Graceful image fallbacks with placeholder images

## 📋 Table of Contents

- [Demo](#demo)
- [Installation](#installation)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Technologies Used](#technologies-used)
- [Components](#components)
- [Available Scripts](#available-scripts)
- [Contributing](#contributing)
- [License](#license)

## 💻 Technologies Used

- **JavaScript** (55.3%)
- **CSS** (41.7%)
- **HTML** (3%)
- **React 19.2.0** - UI library for building interactive components
- **Vite 7.2.2** - Next generation frontend build tool with lightning-fast HMR
- **PropTypes 15.8.1** - Runtime type checking for React components
- **ESLint 9.39.1** - Code quality and consistency linting

## 📁 Project Structure

```
recipeeCard/
├── src/
│   ├── components/
│   │   ├── RecipeCard.jsx       # Main recipe card component
│   │   └── RecipeCard.css       # Recipe card styling
│   ├── assets/                  # Images and static assets
│   ├── App.jsx                  # Main application component
│   ├── App.css                  # Application styling
│   ├── index.css                # Global styles
│   └── main.jsx                 # Application entry point
├── public/                      # Public static files
├── index.html                   # HTML entry point
├── package.json                 # Project dependencies and scripts
├── vite.config.js               # Vite configuration
├── eslint.config.js             # ESLint configuration
└── README.md                    # Project documentation
```

## 🚀 Installation

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Setup

1. Clone the repository:
```bash
git clone https://github.com/UdeepChowdary/recipeeCard.git
cd recipeeCard
```

2. Install dependencies:
```bash
npm install
```

## 🎯 Getting Started

### Development Server

Start the development server with hot module replacement (HMR):

```bash
npm run dev
```

The application will open at `http://localhost:5173` with automatic reload on file changes.

### Build for Production

Create an optimized production build:

```bash
npm run build
```

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Lint Code

Check code quality and style:

```bash
npm run lint
```

## 🧩 Components

### RecipeCard Component

The main component that displays individual recipe information.

**Props:**
- `name` (string, required) - Recipe name
- `cookingTime` (string, required) - Time needed to cook the recipe
- `difficulty` (string, required) - Difficulty level (Easy, Medium, Hard)
- `description` (string, required) - Recipe description
- `image` (string, optional) - URL to recipe image
- `ingredients` (array, optional) - List of ingredients
- `dietaryTags` (array, optional) - Dietary information tags

**Features:**
- Color-coded difficulty levels
- Image error handling with placeholder fallback
- Responsive layout
- Ingredient list display
- Dietary tags display

## 📝 Sample Recipe Data

The application comes with 4 sample recipes:
1. **Pasta Carbonara** - A classic Italian pasta dish (Medium difficulty, 25 mins)
2. **Vegetable Stir Fry** - Quick and healthy option (Easy difficulty, 15 mins)
3. **Chocolate Lava Cake** - Decadent dessert (Hard difficulty, 20 mins)
4. **Avocado Toast** - Simple breakfast option (Easy difficulty, 5 mins)

## 🎨 Styling

The project uses CSS with:
- **Card Layout**: Clean, modern card design with hover effects
- **Color Coding**: Difficulty levels indicated by colors (Green=Easy, Orange=Medium, Red=Hard)
- **Responsive Grid**: Adapts to different screen sizes
- **Professional Typography**: Clean and readable font styling

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1920px and above)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## 🔧 Development Notes

- **HMR (Hot Module Replacement)**: Changes to React components automatically refresh in the browser
- **PropTypes**: All components use PropTypes for type safety
- **ESLint**: Code is automatically checked for style consistency
- **Error Handling**: Image loading errors are gracefully handled with placeholders

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**UdeepChowdary** - [@UdeepChowdary](https://github.com/UdeepChowdary)

## 🙏 Acknowledgments

- Recipe images from [Unsplash](https://unsplash.com/) and [Pexels](https://www.pexels.com/)
- Built with [React](https://react.dev/) and [Vite](https://vitejs.dev/)
- Icons and emojis for enhanced user experience

---

**Happy Cooking! 👨‍🍳👩‍🍳**