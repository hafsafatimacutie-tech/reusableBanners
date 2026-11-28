# Reusable Banners

A React app that builds reusable banner cards from a list of data objects. A single `BannerCardItem` component is reused to render every card.

## Features
- Takes a `bannerCardsList` array, where each `bannerCardItem` has:
  - `id` (Number): used as the `key` for each `BannerCardItem`
  - `headerText` (String): the banner heading
  - `description` (String): the banner text
  - `className` (String): applied as the `className` of the list item in `BannerCardItem`
- Renders the cards with `map()` and a reusable `BannerCardItem` component
- Passes data to the component using props
- Gives each card its own style through the dynamic `className`

## Concepts Practiced
- Reusable React components
- Props
- Rendering lists with `map()` and unique `key`s
- Dynamic `className` values
- CSS styling

## Tech Used
- React
- JavaScript (ES6)
- HTML and CSS

## How to View
Open `index.html` in your browser.

## Files
- `index.js`: components and the banner card list
- `index.css`: styles
- `index.html`: page entry point been learning? Take a look at the Cheat Sheets.
