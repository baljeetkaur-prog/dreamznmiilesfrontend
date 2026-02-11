var google;

function init() {
  // Wait until #map is available
  var mapElement = document.getElementById('map');

  if (!mapElement) {
    console.error("Map container with ID 'map' not found.");
    return;
  }

  var myLatlng = new google.maps.LatLng(40.69847032728747, -73.9514422416687);

  var mapOptions = {
    zoom: 7,
    center: myLatlng,
    scrollwheel: false,
    styles: [
      {
        "featureType": "administrative.country",
        "elementType": "geometry",
        "stylers": [
          { "visibility": "simplified" },
          { "hue": "#ff0000" }
        ]
      }
    ]
  };

  var map = new google.maps.Map(mapElement, mapOptions);

  var addresses = ['New York'];

  for (var x = 0; x < addresses.length; x++) {
    $.getJSON(
      'https://maps.googleapis.com/maps/api/geocode/json?address=' + encodeURIComponent(addresses[x]) + '&key=YOUR_GOOGLE_MAPS_API_KEY',
      function (data) {
        if (data.status === "OK") {
          var p = data.results[0].geometry.location;
          var latlng = new google.maps.LatLng(p.lat, p.lng);
          new google.maps.Marker({
            position: latlng,
            map: map,
            icon: 'images/loc.png'
          });
        } else {
          console.error("Geocoding failed:", data.status);
        }
      }
    );
  }
}

// Wait for DOM before calling init
document.addEventListener('DOMContentLoaded', function () {
  if (typeof google !== "undefined" && google.maps) {
    init();
  } else {
    // Retry if maps script isn't ready yet
    const interval = setInterval(() => {
      if (typeof google !== "undefined" && google.maps) {
        clearInterval(interval);
        init();
      }
    }, 100);
  }
});
