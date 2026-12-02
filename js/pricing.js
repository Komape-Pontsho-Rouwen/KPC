// js/pricing.js: the rates used to work out the preliminary estimate.
// Change the numbers here. Nothing else needs to change.
//
// All amounts are in rand. A range is [lowest, highest]. Use null when a job can only be priced after the work is assessed.
// The words in quotes (for example "Leak or repair") must match the options on the estimate form exactly.
//
// THE FIGURES BELOW ARE SAMPLE NUMBERS FOR TESTING. They are not Katz Plumbing & Construction prices.
// Enter the real rates, then change mode to "live".

window.KATZ_PRICING = {
  mode: "demo",          // "demo": shows the figures with a "sample figures" warning (for testing)
                         // "live": shows the figures to customers as the estimate
                         // "off":  shows no price, only a summary of the request
  round: 50,             // figures are rounded to the nearest R50
  tileExtraPercent: 10,  // extra tiles to buy for cuts and breakage (shown in the tiling note)

  plumbing: {            // price for the whole job, by what needs doing
    "Leak or repair": [450, 1500],
    "New installation": [1500, 5000],
    "Blocked drain or sewer": [600, 1800],
    "Maintenance": [400, 1200],
    "Something else": null
  },

  geyser: {              // price for the whole job, then multiplied by the geyser type
    jobs: {
      "Replace the old geyser": [3500, 6500],
      "Repair the existing geyser": [800, 2200],
      "New installation (new house or first geyser)": [4000, 7500]
    },
    typeMultiplier: { "Electric": 1, "Solar": 1.8, "Not sure": 1 }
  },

  painting: {            // price per room
    perRoom: { "Interior": [650, 1100], "Exterior": [900, 1600], "Both": [800, 1400] }
  },

  tiling: {              // price per m²
    perM2: { "Wall": [220, 380], "Floor": [250, 420], "Both": [240, 400] }
  },

  plastering: {          // price per m², multiplied by interior / exterior
    perM2: {
      "New wall (never plastered or painted)": [140, 220],
      "Repair (old plaster removed and redone)": [200, 320],
      "Both": [180, 280]
    },
    areaMultiplier: { "Interior": 1, "Exterior": 1.2, "Both": 1.1 }
  },

  building: {            // price per m²
    perM2: { "Extension": [6500, 9500], "New build": [7500, 11000], "Renovation": [3500, 7000], "Something else": null }
  }
};