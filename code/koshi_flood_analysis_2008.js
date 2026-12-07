
// ============================================================================
// PROJECT: KOSHI FLOOD ANALYSIS (AUGUST–SEPTEMBER 2008)
// Author: Charan Bhattarai
// Citation: Bhattarai, C. (2026)
// Platform: Google Earth Engine
// Data: MODIS MOD09GA.061
// Study Area: Koshi River Basin, Nepal
// ============================================================================

// ---------------------------------------------------------------------------
// 1. STUDY AREA
// ---------------------------------------------------------------------------

var Koshibasinbou = ee.FeatureCollection(
  "projects/mygeepr/assets/Koshibasin"
);

var roi = Koshibasinbou.geometry();

Map.centerObject(roi, 8);

Map.addLayer(
  Koshibasinbou,
  {color: 'red'},
  'Koshi Basin Boundary'
);

// ---------------------------------------------------------------------------
// 2. MODIS SURFACE REFLECTANCE DATA
// ---------------------------------------------------------------------------

var modis = ee.ImageCollection("MODIS/061/MOD09GA")
  .filterBounds(roi)
  .filterDate('2008-08-01', '2008-09-30');

// ---------------------------------------------------------------------------
// 3. NORMALIZED DIFFERENCE WATER INDEX (NDWI)
// ---------------------------------------------------------------------------

function getWater(image) {

  var ndwi = image.normalizedDifference([
    'sur_refl_b04',
    'sur_refl_b02'
  ]).rename('NDWI');

  var water = ndwi.gt(0.2).selfMask();

  return water.copyProperties(
    image,
    ['system:time_start']
  );
}

var waterCol = modis.map(getWater);

// ---------------------------------------------------------------------------
// 4. FLOOD FREQUENCY / WATER OBSERVATION FREQUENCY
// ---------------------------------------------------------------------------

var floodDuration = waterCol.sum().clip(roi);

Map.addLayer(
  floodDuration,
  {
    min: 0,
    max: 20,
    palette: ['white', 'yellow', 'orange', 'red']
  },
  'Flood Frequency'
);

// ---------------------------------------------------------------------------
// 5. MAXIMUM OBSERVED WATER EXTENT
// ---------------------------------------------------------------------------

var floodExtent = waterCol.max().clip(roi);

Map.addLayer(
  floodExtent,
  {
    palette: ['blue']
  },
  'Maximum Observed Water Extent'
);

// ---------------------------------------------------------------------------
// 6. TEMPORAL ANIMATION FRAMES
// ---------------------------------------------------------------------------

var vis = {
  min: 0,
  max: 1,
  palette: ['white', 'blue']
};

var frames = waterCol.map(function(img) {

  return img.visualize(vis).clip(roi);

});

// ---------------------------------------------------------------------------
// 7. EXPORT FLOOD EXTENT TO GOOGLE DRIVE
// ---------------------------------------------------------------------------

Export.image.toDrive({

  image: floodExtent,

  description: 'Koshi_Flood_Extent_2008',

  region: roi,

  scale: 250,

  maxPixels: 1e13

});

// ============================================================================
// END OF SCRIPT
// ============================================================================

// Citation:
// Bhattarai, C. (2026). Koshi Flood Analysis (August–September 2008).
// Google Earth Engine JavaScript code.
