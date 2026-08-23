type geoData = {
  coords: {
    latitude: number;
    longitude: number;
  };
};

type geoErr = {
  code: number;
  message: string;
};

const useCurrentLocation = () => {

  function successCb(data: geoData, resolve: Function) {
    resolve({
      coords: {lat : data.coords.latitude, lng : data.coords.longitude},
      success: true
    });
  }

  function errCb(err: geoErr, reject: Function) {    
    switch (err.code) {
      case 1:
        reject(({
          success: false,
          message: "Location permission was denied. Allow location access in your browser settings or search for a city manually."}));
        break;

      case 2:
        reject({
          success: false,
          message: "We couldn't determine your location. Please try again or search for a city manually."
        });
        break;

      case 3:
        reject({
          success: false,
          message: "Location request timed out. Please try again."
        });
        break;

      default:
        reject({
          success: false,
          message: err?.message || "Something went wrong"
        });
    }
  }

  function getCurrentLocation():Promise<any> {
    return new Promise((resolve, reject) => {

      navigator.geolocation.getCurrentPosition(
        (data) => successCb(data, resolve),
        (err) => errCb(err, reject),
        {
          enableHighAccuracy: true,
          timeout: 15 * 1000,
          maximumAge: 300000
        }
      );

    });
  }

  return {
    getCurrentLocation
  };
};

export default useCurrentLocation;