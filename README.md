
# Koshi Flood Analysis (August–September 2008)

### MODIS-Based Flood Mapping Using Google Earth Engine

**Author:** Charan Bhattarai  
**Year:** 2026  
**Citation:** Bhattarai, C. (2026).

---

## 1. Overview

This project presents a satellite-based assessment of the
August–September 2008 Koshi River flood in Nepal using
Google Earth Engine (GEE).

The analysis uses MODIS Terra Surface Reflectance data
(MOD09GA.061) to identify water-covered areas through
the Normalized Difference Water Index (NDWI).

The workflow generates:

- NDWI-based water classification.
- Water observation frequency mapping.
- Maximum observed water extent.
- Temporal image frames for potential animation.
- Exportable flood extent raster.

## 2. Study Area

The study focuses on the Koshi River Basin, Nepal.

The basin boundary is accessed through a Google Earth
Engine FeatureCollection asset.

```javascript
var Koshibasinbou = ee.FeatureCollection(
  "projects/mygeepr/assets/Koshibasin"
);
```

Note: Users must have access to their own boundary asset
or upload an equivalent Koshi Basin boundary.

## 3. Data Sources

| Dataset | Application |
|---|---|
| MODIS MOD09GA.061 | Surface reflectance |
| Koshi Basin boundary | Study area delineation |

**Temporal coverage:** 1 August – 30 September 2008.

## 4. Methodology

### 4.1 Water Index

NDWI is calculated using MODIS Green and Near-Infrared
reflectance bands.

NDWI = (Green - NIR) / (Green + NIR)

MODIS band 4 represents Green reflectance, while
band 2 represents Near-Infrared reflectance.

### 4.2 Water Classification

Pixels with NDWI greater than 0.2 are classified as water.

### 4.3 Water Observation Frequency

The classified water images are summed to identify
the frequency of water detection during the study period.

This represents water-positive observations rather
than confirmed consecutive flood days.

### 4.4 Maximum Water Extent

The maximum operation identifies pixels classified
as water in at least one observation during the
analysis period.

## 5. Outputs

The script generates:

1. Koshi Basin boundary map.
2. Water observation frequency map.
3. Maximum observed water extent map.
4. Temporal visualization frames.
5. Exportable flood extent GeoTIFF through Google Drive.

## 6. How to Run

1. Open Google Earth Engine Code Editor:
   https://code.earthengine.google.com/

2. Copy the JavaScript script from:

   `code/koshi_flood_analysis_2008.js`

3. Ensure access to the Koshi Basin boundary asset
   or replace it with your own boundary.

4. Run the script.

5. Check the generated map layers.

6. Open the Tasks tab and run the image export.

## 7. Requirements

- Google Earth Engine account.
- Access to MODIS MOD09GA.061.
- Koshi Basin boundary FeatureCollection.

## 8. Limitations

- NDWI thresholding alone does not distinguish all
  permanent water and floodwater.
- Cloud and quality masking should be incorporated
  for more robust flood detection.
- Observation frequency is not equivalent to
  consecutive flood duration.
- Flood extent estimates depend on spatial resolution
  and the selected water classification threshold.

## 9. Author and Citation

**Author:** Charan Bhattarai

**Recommended citation:**

Bhattarai, C. (2026). *Koshi Flood Analysis
(August–September 2008): MODIS-Based Flood Mapping
Using Google Earth Engine* [Computer software].
GitHub.

Please cite this repository when using or adapting
the code in academic or research work.

## 10. License

This project is distributed under the MIT License.
