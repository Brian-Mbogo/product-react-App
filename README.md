# Product React App

A simple React (Create React App) project that displays a product card and a personalized greeting with a custom image.

## Features

- Product card UI built with `react-bootstrap`
- Product data stored in `src/data/product.js`
- Custom SVG assets in `src/assets/` (no default React logo usage)

## Tech Stack

- React (Create React App)
- React Bootstrap + Bootstrap CSS
- Jest + React Testing Library (basic test included)

## Getting Started

### Prerequisites

- Node.js + npm

### Install

```bash
npm install
```

If you are on Windows PowerShell and `npm` errors because scripts are disabled, use:

```bash
npm.cmd install
```

### Run (Development)

```bash
npm start
```

Or on Windows PowerShell:

```bash
npm.cmd start
```

The app runs on `http://localhost:3000`.

### Run Tests

```bash
npm test
```

Or (non-interactive):

```bash
npm.cmd test -- --watchAll=false --runInBand
```

### Build

```bash
npm run build
```

## Project Structure

```text
src/
  assets/
    product-headphones.svg
    welcome.svg
  components/
    product/
      ProductCard.js
      ProductDescription.js
      ProductImage.js
      ProductName.js
      ProductPrice.js
  data/
    product.js
  App.js
  App.css
  index.js
```

## Notes

- Tab icon is configured via `public/index.html` + `public/favicon.ico`.
