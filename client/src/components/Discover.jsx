import { MapPin } from 'lucide-react';

export function Discover() {
  const location = 'Coimbatore South';

  const nearbyPlaces = [
    {
      id: 1,
      name: 'Marudhamalai Temple',
      distance: '12 km',
      image: 'https://picsum.photos/400/250?random=1',
    },
    {
      id: 2,
      name: 'Perur Pateeswarar Temple',
      distance: '6 km',
      image: 'https://picsum.photos/400/250?random=2',
    },
    {
      id: 3,
      name: 'VOC Park & Zoo',
      distance: '4 km',
      image: 'https://picsum.photos/400/250?random=3',
    },
    {
      id: 4,
      name: 'Brookefields Mall',
      distance: '3 km',
      image: 'https://picsum.photos/400/250?random=4',
    },
    {
      id: 5,
      name: 'Ukkadam Lake',
      distance: '5 km',
      image: 'https://picsum.photos/400/250?random=5',
    },
  ];

  return (
    <div className="container my-4">
      {/* Location */}
      <div className="d-flex align-items-center mb-4">
        <MapPin className="me-2 text-primary" />
        <h4 className="mb-0">Current Location: {location}</h4>
      </div>

      {/* Nearby Places */}
      <h5 className="mb-3">Famous Places Nearby</h5>

      <div className="row">
        {nearbyPlaces.map((place) => (
          <div key={place.id} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <img
                src={place.image}
                alt={place.name}
                className="card-img-top"
                style={{ height: '180px', objectFit: 'cover' }}
                loading="lazy"
              />
              <div className="card-body">
                <h6 className="card-title mb-1">{place.name}</h6>
                <p className="card-text text-muted">
                  {place.distance} away
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
