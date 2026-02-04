import React from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

const mapStyles = {
  height: '100%',
  width: '100%'
};

const defaultCenter = {
  lat: 40.7128,
  lng: -74.0060
};

const MapComponent = () => {
  return (
    <LoadScript
googleMapsApiKey="AIzaSy***************************************"
    >
      <GoogleMap
        mapContainerStyle={mapStyles}
        zoom={10}
        center={defaultCenter}
      >
        <Marker position={defaultCenter} />
      </GoogleMap>
    </LoadScript>
  );
};

export default MapComponent;
