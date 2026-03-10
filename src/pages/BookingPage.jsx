import React, { useState } from 'react';
import './BookingPage.css';
import RoomCard from '../components/RoomCard';
import BookingForm from '../components/BookingForm';

function BookingPage({ setCurrentPage }) {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingData, setBookingData] = useState(null);

  const rooms = [
    { id: 'standard', name: 'Standardrum', price: 1200, description: 'Bekvämt rum med alla basfaciliteter', image: '🛏️' },
    { id: 'deluxe', name: 'Deluxe', price: 2200, description: 'Rymligt rum med havsutsikt och balkong', image: '🌟' },
    { id: 'suite', name: 'Suite', price: 3500, description: 'Lyxig svit med separat vardagsrum och jacuzzi', image: '👑' }
  ];

  const handleRoomSelect = (room) => {
    setSelectedRoom(room);
  };

  const handleBookingSubmit = (formData) => {
    // Kombinera rumsinfo med formulärdata
    const completeBooking = {
      ...formData,
      room: selectedRoom,
      bookingDate: new Date().toISOString(),
      bookingId: 'BK' + Math.random().toString(36).substr(2, 9).toUpperCase()
    };

    // Spara i localStorage (VG-krav)
    const existingBookings = JSON.parse(localStorage.getItem('hotelBookings') || '[]');
    existingBookings.push(completeBooking);
    localStorage.setItem('hotelBookings', JSON.stringify(existingBookings));

    setBookingData(completeBooking);
    setBookingConfirmed(true);
  };

  const handleNewBooking = () => {
    setSelectedRoom(null);
    setBookingConfirmed(false);
    setBookingData(null);
  };

  if (bookingConfirmed) {
    return (
      <div className="booking-page">
        <div className="confirmation-container">
          <div className="success-icon">✓</div>
          <h2>Bokningen är bekräftad!</h2>
          <p>Tack för din bokning, {bookingData?.name}!</p>
          <div className="booking-details">
            <h3>Bokningsdetaljer:</h3>
            <p><strong>Boknings-ID:</strong> {bookingData?.bookingId}</p>
            <p><strong>Rum:</strong> {bookingData?.room.name}</p>
            <p><strong>Incheckning:</strong> {bookingData?.checkIn}</p>
            <p><strong>Utcheckning:</strong> {bookingData?.checkOut}</p>
            <p><strong>Gäster:</strong> {bookingData?.guests}</p>
            <p><strong>Totalpris:</strong> {bookingData?.room.price * bookingData?.nights} kr</p>
          </div>
          <button className="new-booking-btn" onClick={handleNewBooking}>
            Gör en ny bokning
          </button>
          <button className="home-btn" onClick={() => setCurrentPage('home')}>
            Tillbaka till startsidan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <h1>Boka ditt rum</h1>
      
      {!selectedRoom ? (
        <div className="room-selection">
          <h2>Välj rumstyp</h2>
          <div className="rooms-grid">
            {rooms.map(room => (
              <RoomCard 
                key={room.id}
                room={room}
                onSelect={handleRoomSelect}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="booking-flow">
          <div className="selected-room-info">
            <h2>Du har valt: {selectedRoom.name}</h2>
            <button className="change-room-btn" onClick={() => setSelectedRoom(null)}>
              Ändra val
            </button>
          </div>
          <BookingForm 
            selectedRoom={selectedRoom}
            onSubmit={handleBookingSubmit}
          />
        </div>
      )}
    </div>
  );
}

export default BookingPage;