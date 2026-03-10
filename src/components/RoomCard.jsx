import React from 'react';
import './RoomCard.css';

function RoomCard({ room, onSelect }) {
  return (
    <div className="room-card" onClick={() => onSelect(room)}>
      <div className="room-icon">{room.image}</div>
      <h3>{room.name}</h3>
      <p className="room-description">{room.description}</p>
      <p className="room-price">{room.price} kr / natt</p>
      <button className="select-room-btn">Välj rum</button>
    </div>
  );
}

export default RoomCard;