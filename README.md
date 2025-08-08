# Nx Microfrontend Project

This is an Nx workspace with a main React application and a microfrontend button app that demonstrates Module Federation.

## Project Structure

- `apps/mf-cursor/` - Main React application (port 4200)
- `apps/button-app/` - Microfrontend button app (port 4201)

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm

### Installation

```bash
npm install
```

### Running the Applications

You need to run both applications simultaneously for the microfrontend to work properly.

#### Terminal 1 - Main App
```bash
npx nx serve mf-cursor
```

#### Terminal 2 - Button App (Microfrontend)
```bash
npx nx serve button-app
```

### Accessing the Applications

- Main App: http://localhost:4200
- Button App: http://localhost:4201

## How it Works

1. **Main App (mf-cursor)**: The host application that consumes the remote button component
2. **Button App (button-app)**: The microfrontend that exposes a button component via Module Federation

The main app dynamically loads the button component from the button-app microfrontend and displays it in a dedicated section.

## Module Federation Configuration

- **Main App**: Configured as a host that consumes the `buttonApp` remote
- **Button App**: Configured as a remote that exposes the `Button` component

## Development

- The main app runs on port 4200
- The button app runs on port 4201
- Both apps use webpack with Module Federation plugin
- Shared dependencies (React, React-DOM) are configured as singletons

## Building for Production

```bash
# Build both applications
npx nx build mf-cursor
npx nx build button-app
```

## Learn More

- [Nx Documentation](https://nx.dev/)
- [Module Federation Documentation](https://webpack.js.org/concepts/module-federation/)
- [React Documentation](https://react.dev/)
