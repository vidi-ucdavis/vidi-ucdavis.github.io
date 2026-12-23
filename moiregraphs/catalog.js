// Figure 6 order. NASA catalog dates are date_created, not observation times.
const photos = [
  {
    "id": "PIA01598",
    "name": "Great Red Spot",
    "target": "Jupiter",
    "orbits": "Sun",
    "mission": "Hubble Space Telescope",
    "match": "visual",
    "title": "Hubble Views Ancient Storm in the Atmosphere of Jupiter - February, 1995",
    "date": "1999-08-24",
    "credit": "Amy Simon Cornell U., Reta Beebe NMSU, Heidi Hammel Space Science Institute, MIT"
  },
  {
    "id": "PIA03149",
    "name": "Solar prominence",
    "target": "Sun",
    "orbits": null,
    "mission": "SOHO",
    "match": "visual",
    "title": "Handle-shaped Prominence",
    "date": "2001-02-17",
    "credit": "ESA/NASA/SOHO"
  },
  {
    "id": "PIA03150",
    "name": "Solar composite",
    "target": "Sun",
    "orbits": null,
    "mission": "SOHO",
    "match": "visual",
    "title": "Color Composite of Solar Features",
    "date": "2001-02-17",
    "credit": "ESA/NASA/SOHO"
  },
  {
    "id": "PIA03451",
    "name": "Jupiter in crescent",
    "target": "Jupiter",
    "orbits": "Sun",
    "mission": "Cassini",
    "match": "visual",
    "title": "Cassini Farewell to Jupiter",
    "date": "2001-05-31",
    "credit": "NASA/JPL/University of Arizona"
  },
  {
    "id": "PIA02873",
    "name": "Globe of Jupiter",
    "target": "Jupiter",
    "orbits": "Sun",
    "mission": "Cassini",
    "match": "likely",
    "title": "High Resolution Globe of Jupiter",
    "date": "2001-01-30",
    "credit": "NASA/JPL/University of Arizona"
  },
  {
    "id": "PIA00829",
    "name": "Red Spot in infrared",
    "target": "Jupiter",
    "orbits": "Sun",
    "mission": "Galileo",
    "match": "likely",
    "title": "Mosaic of Jupiter Great Red Spot in the near infrared",
    "date": "1999-09-27",
    "credit": "NASA/JPL"
  },
  {
    "id": "PIA02294",
    "name": "Io mosaic",
    "target": "Io",
    "orbits": "Jupiter",
    "mission": "Voyager",
    "match": "visual",
    "title": "Io 2x2 Mosaic",
    "date": "2000-06-08",
    "credit": "NASA/JPL"
  },
  {
    "id": "PIA01987",
    "name": "Ganymede",
    "target": "Ganymede",
    "orbits": "Jupiter",
    "mission": "Voyager",
    "match": "visual",
    "title": "Ganymede",
    "date": "1999-07-23",
    "credit": "NASA/JPL"
  },
  {
    "id": "F6-E",
    "name": "Europa · inferred",
    "target": "Europa",
    "orbits": "Jupiter",
    "mission": "Galileo",
    "match": "figure",
    "rect": [
      14,
      133,
      340,
      31,
      53
    ],
    "credit": "NASA Planetary Photojournal, via Figure 6"
  },
  {
    "id": "PIA03456",
    "name": "Callisto in color",
    "target": "Callisto",
    "orbits": "Jupiter",
    "mission": "Galileo",
    "match": "visual",
    "title": "Global Callisto in Color",
    "date": "2001-08-22",
    "credit": "NASA/JPL/DLR"
  },
  {
    "id": "PIA00450",
    "name": "Solar System portrait",
    "target": "Sun",
    "orbits": null,
    "mission": "Voyager",
    "match": "visual",
    "title": "Solar System Portrait - View of the Sun, Earth and Venus",
    "date": "1996-09-13",
    "credit": "NASA/JPL"
  },
  {
    "id": "F6-G",
    "name": "Galaxy panorama",
    "target": "Milky Way",
    "orbits": null,
    "mission": null,
    "match": "figure",
    "rect": [
      15,
      304,
      449,
      26,
      15
    ],
    "credit": "NASA Planetary Photojournal, via Figure 6"
  },
  {
    "id": "PIA04213",
    "name": "Edge-on galaxy",
    "target": "ESO 510-G13",
    "orbits": null,
    "mission": "Hubble Space Telescope",
    "match": "visual",
    "title": "Edge-on Galaxy",
    "date": "1999-12-30",
    "credit": "NASA/Space Telescope Science Institute"
  },
  {
    "id": "PIA04208",
    "name": "Galaxy NGC 3079",
    "target": "NGC 3079",
    "orbits": null,
    "mission": "Hubble Space Telescope",
    "match": "visual",
    "title": "Galaxy NGC 3079",
    "date": "1999-12-02",
    "credit": "NASA/Space Telescope Science Institute"
  },
  {
    "id": "PIA04218",
    "name": "Cigar Galaxy",
    "target": "M82",
    "orbits": null,
    "mission": "Hubble Space Telescope",
    "match": "visual",
    "title": "Galaxy M82",
    "date": "1999-12-02",
    "credit": "NASA, ESA, R. de Grijs Institute of Astronomy, Cambridge, UK"
  },
  {
    "id": "PIA04224",
    "name": "Backwards spiral",
    "target": "NGC 4622",
    "orbits": null,
    "mission": "Hubble Space Telescope",
    "match": "visual",
    "title": "Backwards Spiral Galaxy",
    "date": "1999-12-01",
    "credit": "NASA and the Hubble Heritage Team STScI/AURA Acknowledgment: Dr. Ron Buta U. Alabama, Dr. Gene Byrd U. Alabama and Tarsh Freeman Bevill State Comm. College"
  },
  {
    "id": "PIA04219",
    "name": "Galaxy NGC 1512",
    "target": "NGC 1512",
    "orbits": null,
    "mission": "Hubble Space Telescope",
    "match": "visual",
    "title": "Galaxy NGC 1512",
    "date": "1999-12-01",
    "credit": "NASA/Space Telescope Science Institute"
  },
  {
    "id": "PIA04215",
    "name": "Horsehead Nebula",
    "target": "Horsehead Nebula",
    "orbits": null,
    "mission": "Hubble Space Telescope",
    "match": "visual",
    "title": "Horsehead Nebula",
    "date": "1999-12-01",
    "credit": "JPL/NASA, NOAO, ESA and The Hubble Heritage Team, STScI/AURA"
  },
  {
    "id": "F6-M",
    "name": "Unidentified disk",
    "target": null,
    "orbits": null,
    "mission": null,
    "match": "figure",
    "rect": [
      15,
      455,
      243,
      26,
      20
    ],
    "credit": "NASA Planetary Photojournal, via Figure 6"
  },
  {
    "id": "F6-V",
    "name": "Venus hemispheres",
    "target": "Venus",
    "orbits": "Sun",
    "mission": "Magellan",
    "match": "figure",
    "rect": [
      15,
      377,
      410,
      26,
      15
    ],
    "credit": "NASA Planetary Photojournal, via Figure 6"
  },
  {
    "id": "PIA01544",
    "name": "Venus cloud tops",
    "target": "Venus",
    "orbits": "Sun",
    "mission": "Hubble Space Telescope",
    "match": "visual",
    "title": "Venus Cloud Tops Viewed by Hubble",
    "date": "1999-05-18",
    "credit": "NASA/JPL"
  },
  {
    "id": "PIA00160",
    "name": "Venus at 270° E",
    "target": "Venus",
    "orbits": "Sun",
    "mission": "Magellan",
    "match": "visual",
    "title": "Hemispheric View of Venus Centered at 270° East Longitude",
    "date": "1998-06-04",
    "credit": "NASA/JPL/USGS"
  },
  {
    "id": "PIA00159",
    "name": "Venus at 180° E",
    "target": "Venus",
    "orbits": "Sun",
    "mission": "Magellan",
    "match": "visual",
    "title": "Hemispheric View of Venus Centered at 180° East Longitude",
    "date": "1998-06-04",
    "credit": "NASA/JPL/USGS"
  },
  {
    "id": "PIA00158",
    "name": "Venus at 90° E",
    "target": "Venus",
    "orbits": "Sun",
    "mission": "Magellan",
    "match": "visual",
    "title": "Hemispheric View of Venus Centered at 90 Degrees East Longitude",
    "date": "1998-06-04",
    "credit": "NASA/JPL/USGS"
  },
  {
    "id": "PIA00157",
    "name": "Venus at 0° E",
    "target": "Venus",
    "orbits": "Sun",
    "mission": "Magellan",
    "match": "visual",
    "title": "Hemispheric View of Venus Centered at 0 Degrees East Longitude",
    "date": "1998-06-04",
    "credit": "NASA/JPL/USGS"
  },
  {
    "id": "PIA01589",
    "name": "Mars from Hubble",
    "target": "Mars",
    "orbits": "Sun",
    "mission": "Hubble Space Telescope",
    "match": "likely",
    "title": "A Closer Hubble Encounter With Mars - Pathfinder Landing Site",
    "date": "1999-08-23",
    "credit": "Steve Lee University of Colorado, Jim Bell Cornell University, Mike Wolff Space Science Institute, and NASA"
  },
  {
    "id": "PIA00996",
    "name": "Deimos",
    "target": "Deimos",
    "orbits": "Mars",
    "mission": "Mars Pathfinder",
    "match": "visual",
    "title": "Deimos",
    "date": "1997-11-04",
    "credit": "NASA/JPL"
  },
  {
    "id": "PIA00997",
    "name": "Phobos",
    "target": "Phobos",
    "orbits": "Mars",
    "mission": "Mars Pathfinder",
    "match": "visual",
    "title": "Phobos",
    "date": "1997-11-04",
    "credit": "NASA/JPL"
  },
  {
    "id": "PIA01333",
    "name": "Phobos terrain",
    "target": "Phobos",
    "orbits": "Mars",
    "mission": "Mars Global Surveyor",
    "match": "visual",
    "title": "High-Resolution MOC Image of Phobos",
    "date": "2000-09-16",
    "credit": "NASA/JPL/Malin Space Science Systems"
  },
  {
    "id": "PIA00618",
    "name": "Airbag retraction",
    "target": "Mars",
    "orbits": "Sun",
    "mission": "Mars Pathfinder",
    "match": "likely",
    "title": "Airbag Retraction",
    "date": "1997-07-05",
    "credit": "NASA/JPL"
  },
  {
    "id": "F6-P",
    "name": "Pathfinder surface",
    "target": "Mars",
    "orbits": "Sun",
    "mission": "Mars Pathfinder",
    "match": "figure",
    "rect": [
      14,
      235,
      26,
      15,
      26
    ],
    "credit": "NASA Planetary Photojournal, via Figure 6"
  },
  {
    "id": "PIA00633",
    "name": "Rover tracks",
    "target": "Mars",
    "orbits": "Sun",
    "mission": "Mars Pathfinder",
    "match": "likely",
    "title": "Rover Tracks",
    "date": "1997-07-07",
    "credit": "NASA/JPL"
  },
  {
    "id": "PIA03159",
    "name": "Saturn in 1997",
    "target": "Saturn",
    "orbits": "Sun",
    "mission": "Hubble Space Telescope",
    "match": "likely",
    "title": "A Change of Seasons on Saturn - October, 1997",
    "date": "2001-07-21",
    "credit": "NASA and The Hubble Heritage Team STScI/AURA. Acknowledgment: R.G. French Wellesley College, J. Cuzzi NASA/Ames, L. Dones SwRI, and J. Lissauer NASA/Ames"
  },
  {
    "id": "PIA00733",
    "name": "Titan",
    "target": "Titan",
    "orbits": "Saturn",
    "mission": "Voyager",
    "match": "likely",
    "title": "Titan Brighter Southern Hemisphere",
    "date": "1997-09-25",
    "credit": "NASA/JPL"
  },
  {
    "id": "PIA02240",
    "name": "Rhea",
    "target": "Rhea",
    "orbits": "Saturn",
    "mission": "Voyager",
    "match": "visual",
    "title": "Saturn Moon Rhea",
    "date": "2000-02-07",
    "credit": "NASA/JPL"
  },
  {
    "id": "PIA00348",
    "name": "Iapetus",
    "target": "Iapetus",
    "orbits": "Saturn",
    "mission": "Voyager",
    "match": "likely",
    "title": "Iapetus Bright and Dark Terrains",
    "date": "1998-06-04",
    "credit": "NASA/JPL/USGS"
  },
  {
    "id": "PIA01143",
    "name": "Saturn in false color",
    "target": "Saturn",
    "orbits": "Sun",
    "mission": "Voyager",
    "match": "likely",
    "title": "Saturn With Rhea and Dione false color",
    "date": "1998-08-28",
    "credit": "NASA/JPL"
  },
  {
    "id": "PIA02963",
    "name": "Uranus and rings",
    "target": "Uranus",
    "orbits": "Sun",
    "mission": "Hubble Space Telescope",
    "match": "visual",
    "title": "Hubble Finds Many Bright Clouds on Uranus",
    "date": "2000-08-24",
    "credit": "NASA/JPL/STScI"
  },
  {
    "id": "PIA00043",
    "name": "Miranda",
    "target": "Miranda",
    "orbits": "Uranus",
    "mission": "Voyager",
    "match": "likely",
    "title": "Miranda - High Resolution Mosaic",
    "date": "1996-08-01",
    "credit": "NASA/JPL"
  },
  {
    "id": "PIA00041",
    "name": "Ariel",
    "target": "Ariel",
    "orbits": "Uranus",
    "mission": "Voyager",
    "match": "likely",
    "title": "Ariel - Highest Resolution Color Picture",
    "date": "1996-01-29",
    "credit": "NASA/JPL"
  },
  {
    "id": "PIA00034",
    "name": "Oberon",
    "target": "Oberon",
    "orbits": "Uranus",
    "mission": "Voyager",
    "match": "likely",
    "title": "Oberon at Voyager Closest Approach",
    "date": "1996-01-29",
    "credit": "NASA/JPL"
  },
  {
    "id": "PIA00036",
    "name": "Titania",
    "target": "Titania",
    "orbits": "Uranus",
    "mission": "Voyager",
    "match": "likely",
    "title": "Titania High-Resolution Color Composite",
    "date": "1996-01-29",
    "credit": "NASA/JPL"
  },
  {
    "id": "PIA00046",
    "name": "Neptune",
    "target": "Neptune",
    "orbits": "Sun",
    "mission": "Voyager",
    "match": "likely",
    "title": "Neptune Full Disk",
    "date": "1996-01-29",
    "credit": "NASA/JPL"
  },
  {
    "id": "PIA02211",
    "name": "Triton",
    "target": "Triton",
    "orbits": "Neptune",
    "mission": "Voyager",
    "match": "likely",
    "title": "Triton",
    "date": "1999-08-19",
    "credit": "NASA/JPL"
  },
  {
    "id": "PIA00827",
    "name": "Pluto and Charon",
    "target": "Pluto",
    "orbits": "Sun",
    "mission": "Hubble Space Telescope",
    "match": "visual",
    "title": "Hubble Portrait of the Double",
    "date": "1998-03-28",
    "credit": "Dr. R. Albrecht, ESA/ESO Space Telescope European Coordinating Facility; NASA"
  }
];
