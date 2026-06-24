import os
import googlemaps

def get_spatial_data(lat: float, lng: float) -> dict:
    """
    Spatial Agent
    Reverse geocodes lat/lng into ward, zone, and district using Google Maps API.
    If no API key is provided, returns mock data for development.
    """
    api_key = os.environ.get("GOOGLE_MAPS_API_KEY")
    
    if not api_key:
        return {
            "ward": "17",
            "zone": "West Pune",
            "district": "Pune"
        }
        
    try:
        gmaps = googlemaps.Client(key=api_key)
        reverse_geocode_result = gmaps.reverse_geocode((lat, lng))
        
        if not reverse_geocode_result:
            return {"ward": "Unknown", "zone": "Unknown", "district": "Unknown"}
            
        address_components = reverse_geocode_result[0].get('address_components', [])
        
        district = "Unknown"
        zone = "Unknown"
        ward = "Unknown"
        
        for comp in address_components:
            types = comp.get('types', [])
            if 'administrative_area_level_3' in types:
                district = comp['long_name']
            if 'sublocality_level_1' in types:
                zone = comp['long_name']
            if 'sublocality_level_2' in types:
                ward = comp['long_name']
                
        return {
            "ward": ward,
            "zone": zone,
            "district": district
        }
    except Exception as e:
        print(f"Spatial Agent Error: {str(e)}")
        return {
            "ward": "Unknown",
            "zone": "Unknown",
            "district": "Unknown"
        }
