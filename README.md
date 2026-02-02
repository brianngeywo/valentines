```markdown
# ❤️ Valentine's Day App - Interactive Valentine Proposal

A fun, interactive Valentine's Day app where users can ask someone to be their Valentine. The app features playful interactions with the "No" button that tries to avoid being clicked!

## ✨ Features

- 🎨 **Beautiful UI**: Pink gradient background with floating hearts animation
- 💝 **Interactive Game**: The "No" button moves around and gets smaller when hovered
- 🎯 **Chase Mode**: After 5 clicks, the button actively avoids the cursor
- 🎉 **Celebration**: Special animation when "Yes" is selected
- 📱 **Responsive Design**: Works on desktop and mobile devices
- ✨ **Smooth Animations**: CSS animations for floating hearts and transitions

## 🚀 Quick Start

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd valentine-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   or
   ```bash
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

### Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## 🎮 How to Play

1. Open the app in your browser
2. You'll see a Valentine's Day proposal with "Yes!" and "No" buttons
3. Try clicking the "Yes!" button for a celebration
4. Hover over the "No" button - it will move away!
5. Each time you hover, the "No" button gets smaller and moves to a new random position
6. After 5 hovers, the button enters "chase mode" - it will actively avoid your cursor
7. Click the "No" button to reset it to its original position
8. Enjoy the animations and cute graphics!

## 📁 Project Structure

```
valentine-app/
├── src/
│   └── App.tsx          # Main React component
├── public/              # Static assets
├── index.html           # HTML entry point
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── README.md            # This file
```

## 🛠️ Technical Details

This project is built with:

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and building
- **Styling**: Tailwind CSS for utility-first styling
- **Animations**: CSS keyframe animations and React state-based transitions
- **SVG Graphics**: Custom SVG components for hearts and characters

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Customization

You can easily customize:
- Colors by modifying the Tailwind classes in the component
- Animation speeds in the CSS keyframes
- Button text by changing the state conditions
- SVG graphics by editing the SVG components

## 🌐 Browser Support

The app works on all modern browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🔧 Troubleshooting

### Common Issues

1. **Port already in use**: 
   ```bash
   # Kill the process on port 5173
   npx kill-port 5173
   # Then restart the dev server
   npm run dev
   ```

2. **Dependency issues**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **TypeScript errors**:
   ```bash
   npx tsc --noEmit
   ```

### Development Notes

- This project uses the React Compiler which may impact Vite dev & build performances
- ESLint is configured with type-aware rules for better TypeScript support

## 📄 License

This project is created for educational and entertainment purposes. Feel free to use and modify it for your own Valentine's Day proposals!

---

Made with 💝 for Valentine's Day 2025

## 🤝 Contributing

Feel free to submit issues and enhancement requests!
