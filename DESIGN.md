# Javed & Rizwan app: design base

Monochrome, Apple-style. All values live at the top of `app.css`.

## Colour
| Token | Hex | Use |
|---|---|---|
| black | #0B0B0C | Main buttons, selected items, text, demo bar |
| graphite | #2A2B2E | Hover, notices |
| steel | #5F6267 | Secondary text |
| silver | #C4C7CB | "In the chair", chart bars, outlines |
| line | #DFE1E4 | Hairlines |
| mist | #F1F2F3 | Cards, fields |
| white | #FFFFFF | Page |
| red | #B3261E | Small dots: ready to bill, waiting for an answer, low stock, running late |
| green | #1F7A4A | Progress bars, rating line, on target |
| amber | #B86E00 | Slipping: over the aimed time |

Green, amber and red mark a state and always sit next to words. Text stays black or steel.

A slightly lighter red (#E5483D) marks waiting roles on the black demo bar. Salon and team photos are black and white. The bridal photo, shop products and café items are in colour.

## Type
San Francisco through the system font on Apple devices, Inter elsewhere. One family.
Display 44–84 / 700, page title 36, section 22, card title 17, body 16, small 14, smallest 13. Numbers in tables use equal-width figures.

## Shape
Controls 10px, cards 18px, sheets 26px, buttons fully round. Cards are mist on white, with no shadow. Shadows only on things that float.

## Visit stops
Turnaround is a line of stops: Arrive, Check in, Chair, Café, Bill, Leave. Each dial fills with the average time; the black mark is the aim. A tapped stop opens its times through the day, with the aim as a dashed line.

## Motion
Buttons shrink slightly when pressed (160ms). Sheets rise (280ms, 360ms on phone). Notices drop in. The booking tick draws itself once. Calendar and tables never move. Reduced-motion settings are respected.

## Phone
Customer app has a bottom bar: Home, Book, Visits, Shop, Ask us. Bridal, café and wallet open from Home. The last booking steps hide it so the main button stands alone.

## Files
`index.html` page, `app.css` look, `app.js` flows and sample data, `img/` photos.
Flows and content come from the original "Javed & Rizwan app demo".
