import React, { useState } from 'react';
import './BookingForm.css';

function BookingForm({ selectedRoom, onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: 1
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Rensa felmeddelande för fältet när användaren börjar skriva
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Namn krävs';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'E-post krävs';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Ogiltig e-postadress';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Telefonnummer krävs';
    }

    if (!formData.checkIn) {
      newErrors.checkIn = 'Incheckningsdatum krävs';
    }

    if (!formData.checkOut) {
      newErrors.checkOut = 'Utcheckningsdatum krävs';
    } else if (formData.checkIn && formData.checkOut && formData.checkOut <= formData.checkIn) {
      newErrors.checkOut = 'Utcheckning måste vara efter incheckning';
    }

    if (formData.guests < 1) {
      newErrors.guests = 'Minst 1 gäst';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Beräkna antal nätter
      const checkInDate = new Date(formData.checkIn);
      const checkOutDate = new Date(formData.checkOut);
      const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
      
      onSubmit({
        ...formData,
        nights: nights > 0 ? nights : 1
      });
    }
  };

  // Sätt minsta datum till idag
  const today = new Date().toISOString().split('T')[0];

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <h2>Dina uppgifter</h2>
      
      <div className="form-group">
        <label htmlFor="name">Namn *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={errors.name ? 'error' : ''}
          placeholder="Ange ditt fullständiga namn"
        />
        {errors.name && <span className="error-message">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="email">E-post *</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={errors.email ? 'error' : ''}
          placeholder="din.epost@exempel.se"
        />
        {errors.email && <span className="error-message">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="phone">Telefon *</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className={errors.phone ? 'error' : ''}
          placeholder="070-123 45 67"
        />
        {errors.phone && <span className="error-message">{errors.phone}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="checkIn">Incheckning *</label>
          <input
            type="date"
            id="checkIn"
            name="checkIn"
            min={today}
            value={formData.checkIn}
            onChange={handleChange}
            className={errors.checkIn ? 'error' : ''}
          />
          {errors.checkIn && <span className="error-message">{errors.checkIn}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="checkOut">Utcheckning *</label>
          <input
            type="date"
            id="checkOut"
            name="checkOut"
            min={formData.checkIn || today}
            value={formData.checkOut}
            onChange={handleChange}
            className={errors.checkOut ? 'error' : ''}
          />
          {errors.checkOut && <span className="error-message">{errors.checkOut}</span>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="guests">Antal gäster *</label>
        <input
          type="number"
          id="guests"
          name="guests"
          min="1"
          max="4"
          value={formData.guests}
          onChange={handleChange}
          className={errors.guests ? 'error' : ''}
        />
        {errors.guests && <span className="error-message">{errors.guests}</span>}
      </div>

      <div className="booking-summary">
        <h3>Bokningssammanfattning</h3>
        <p><strong>Rum:</strong> {selectedRoom.name}</p>
        <p><strong>Pris per natt:</strong> {selectedRoom.price} kr</p>
        {formData.checkIn && formData.checkOut && (
          <p><strong>Antal nätter:</strong> {
            Math.ceil((new Date(formData.checkOut) - new Date(formData.checkIn)) / (1000 * 60 * 60 * 24)) || 1
          }</p>
        )}
      </div>

      <button type="submit" className="submit-btn">
        Bekräfta bokning
      </button>
    </form>
  );
}

export default BookingForm;