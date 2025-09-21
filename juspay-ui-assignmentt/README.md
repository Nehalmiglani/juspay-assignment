# 🎯 Juspay UI Assignment

A modern, responsive dashboard application built with React, featuring a comprehensive order management system with dark/light mode support and mobile-first design.

## ✨ Features

### 🎨 **Modern UI/UX**
- **Dark/Light Mode**: Seamless theme switching with persistent preferences
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Material-UI Components**: Beautiful, accessible UI components
- **Smooth Animations**: Hover effects and transitions throughout

### 📊 **Order Management System**
- **Advanced Data Table**: Sortable, filterable order listings
- **Real-time Search**: Instant search across orders, projects, and users
- **Bulk Operations**: Select all, delete multiple orders
- **Status Tracking**: Visual status indicators (In Progress, Complete, Rejected)
- **Modal Forms**: Add new orders with validation

### 🔔 **Smart Notifications**
- **Info Panel**: Contextual notifications and activities
- **Mobile Drawer**: Slide-in notifications panel on mobile
- **Contact Management**: Quick access to team contacts
- **Activity Feed**: Recent user activities and updates

### 🏗️ **Architecture**
- **Context API**: Global state management for themes and panels
- **React Router**: Client-side routing with nested layouts
- **Custom Hooks**: Reusable logic components
- **Component Composition**: Modular, maintainable code structure

## 🚀 Tech Stack

- **Frontend Framework**: React 19.1.1
- **Build Tool**: Vite 7.1.6
- **UI Library**: Material-UI 7.3.2
- **Routing**: React Router DOM 7.9.1
- **Data Tables**: TanStack React Table 8.21.3
- **Charts**: Recharts 3.2.1
- **Icons**: Material-UI Icons 7.3.2
- **Linting**: ESLint 9.35.0

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd juspay-ui-assignmentt
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## 🎯 Usage

### 🌓 Theme Toggle
- Click the theme icon in the top-right navbar to switch between light and dark modes
- Theme preference is automatically saved

### 📱 Responsive Features
- **Desktop**: Full sidebar layout with persistent info panel
- **Mobile**: Collapsible navigation with slide-in modals
- **Tablet**: Optimized layouts for medium screens

### 🔍 Search & Filter
- Use the search bar to find orders by user, project, or address
- Click column headers to sort data
- Select multiple rows for bulk operations

### 📊 Data Management
- View comprehensive order details
- Add new orders via the floating action button
- Track order status with color-coded indicators
- Manage contacts and activities

## 📁 Project Structure

```
src/
├── components/
│   ├── home/           # Landing page components
│   ├── layout/         # Layout components (Sidebar, InfoPanel)
│   ├── navbar/         # Navigation bar with icons
│   ├── panels/         # Sidebar panels
│   ├── table/          # Order table component
│   └── pages/          # Page components
├── context/            # React Context for global state
├── data/              # Static data and mock data
├── assets/            # Images, icons, and static assets
├── App.jsx           # Main application component
└── main.jsx          # Application entry point
```

## 🎨 Key Components

### **Navbar Component**
- Theme toggle functionality
- Search bar with keyboard shortcuts
- Notification system integration
- Responsive icon set for light/dark modes

### **OrderTable Component**
- Advanced data grid with sorting
- Real-time search functionality
- Bulk selection and operations
- Mobile-responsive design

### **InfoPanel Component**
- Notifications and activities feed
- Contact management
- Mobile drawer implementation
- Context-aware styling

### **Context System**
- Global theme management
- Mobile detection
- Info panel state management
- Cross-component communication

## 🛠️ Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🌟 Features Showcase

### 🎨 **Dark Mode Support**
- Complete theme system with context management
- Dark/light mode icons and assets
- Consistent styling across all components

### 📱 **Mobile-First Design**
- Responsive breakpoints for all screen sizes
- Touch-friendly interactions
- Mobile navigation drawer
- Optimized layouts for tablets

### ⚡ **Performance Optimized**
- Vite for fast development and building
- React 19 with latest features
- Lazy loading and code splitting ready
- Optimized bundle size

### 🔧 **Developer Experience**
- Hot Module Replacement (HMR)
- ESLint configuration
- TypeScript support ready
- Modern development tools

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Juspay** for the UI assignment
- **Material-UI** for the beautiful component library
- **React Team** for the amazing framework
- **Vite Team** for the fast build tool

---

**Made with ❤️ and modern React patterns**
