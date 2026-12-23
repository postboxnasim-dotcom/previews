# Victoria Harbour Cruises: build kit

Everything a fresh build needs. Base URL: https://preview.searchvero.com/victoria-harbour-cruises/kit/

## Reviews (reviews/)
- ta1.json to ta5.json: 41 Tripadvisor reviews. ta1 is objects; ta2 to ta5 are arrays:
  [rating, name, date, location, title, body, date_of_visit, trip_type, owner_response]
- g1.json to g3.json: 102 Google reviews as arrays:
  [stars, name (first name + initial), relative date, text (" / " = line break), owner_response]
- Already cleaned: reviews mentioning Viator removed, "Booked through Viator" lines removed,
  one 1-star review with positive text removed. Quote reviews word for word, never edit them.
- Totals shown on site: Tripadvisor 5.0 (41 reviews), Google 4.9 (158 reviews).

## Photos (photos/), all are the operator's own photos
| file | size | people in it |
|---|---|---|
| boat-legislature-passengers.jpg | 1412x941 | people |
| boat-cruise-ship-ogden-point.jpg | 1536x1024 | people-small |
| floating-homes-fishermans-wharf.jpg | 2400x1600 | none |
| hero-boat-legislature-wide.jpg | 1672x941 | people |
| brothers-islands-mountains.jpg | 1536x1024 | none |
| fisgard-lighthouse.jpg | 1536x1024 | check |
| seals-wildlife.jpg | 1536x1024 | none |
| inner-harbour-empress.jpg | 1500x844 | people-small |
| legislature-promenade.jpg | 700x700 | people-small |
| coast-guard-ships-upscaled.jpg | 1440x960 | none |
| seaplane-harbour-air-upscaled.jpg | 1440x960 | none |
| guest-photographing-seals.jpg | 720x480 | people |

Photos with people: never AI-upscale or AI-edit them. The two "-upscaled" files were upscaled 2x with EDSR (no people).

## Brand (brand/)
Real logo files and the Destination Greater Victoria member badge. Navy #0B1F3A, red #C8102E,
fonts Montserrat (headings) + DM Sans (body). Never recolour or redraw the logo.

## Video (video/)
contact-loop-720.mp4 / -480.mp4: 8-second seamless loop of the boat idling (made in Google Flow, approved).

## Booking (Bokun)
- Channel UUID bf099c5a-c942-4927-9552-c76a340912a9, experience 1260552.
- Copy the booking component exactly from the live tour page:
  https://preview.searchvero.com/victoria-harbour-cruises/site/boat-tour/
  (markup, CSS and script of the tb-bk panel; data-eager="0", data-warmup-delay="6000";
  buttons with data-tb-book show "Preparing availability..." then "Check availability";
  side panel on desktop, slide-up on phone; calendar preloads before any click).
- Bokun returns 403 on localhost: test booking only on the live preview.

## Facts (from the client's own site and FAQ)
- 812 Wharf Street, Victoria, BC V8W 1T3. Lower Causeway of the Inner Harbour, in front of the Empress and Milestones.
- Phone +1 604 345 3222 (written 604.345.3222). Email info@victoriaharbourcruises.com
- Parking: paid lot, 150 spaces, 900 Wharf St.
- Tours: 75-minute harbour and coastline tour (main) and 45-minute Inner Harbour option; from CA$45.
- 2027 season starts 16 April 2027. Sails rain or shine (canopy). Washroom on board. Blankets on board.
  Snacks and non-alcoholic drinks for sale. English commentary by local guides. Infants under 2 on lap.
  Service dogs welcome. Not wheelchair accessible yet. Sheltered water, seasickness unlikely.
- Owner: Rod Brown, also runs Vancity Cruises (Vancouver). Crew named in reviews: Sam, Bea, Annalise, Jules, Captain Mike, Captain Zach.
- Socials: Tripadvisor business page d34565891, Instagram @victoriaharbourcruises, Google Maps listing.
- Still to confirm with Rod (don't present as fact): group-sailing offer details, exact departure times,
  whether the address is 812 or 1006 Wharf St (Tourism Victoria lists 1006).
