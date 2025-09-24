import React from 'react';
import PlaceCardItem from './PlaceCardItem';

function PlacesToVisit({ trip }) {
  const itinerary = trip.tripData?.itinerary;

  if (!Array.isArray(itinerary)) {
    return <p className='text-gray-500'>No valid itinerary found.</p>;
  }

  return (
    <div>
      <h2 className='font-bold text-lg'>Places to Visit</h2>
      <div>
        {itinerary.map((item) => (
          <div className='mt-5' key={item.day}>
            <h2 className='font-medium text-lg'>{item.day}</h2>
            <div className='grid md:grid-cols-2 gap-5'>
              {item.plan.map((place) => (
                <div className='' key={place.id}>
                  <h2 className='font-medium text-sm text-orange-600'>{place.time}</h2>
                  <PlaceCardItem place={place} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlacesToVisit;
