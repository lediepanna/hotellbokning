import { useState } from "react";
import "./App.css";

function App() {

const [page,setPage] = useState("home");
const [name,setName] = useState("");
const [date,setDate] = useState("");
const [room,setRoom] = useState("Standard");
const [confirmed,setConfirmed] = useState(false);

function bookRoom(){

const booking = {
name:name,
date:date,
room:room
};

localStorage.setItem("hotelBooking", JSON.stringify(booking));

setConfirmed(true);

}

return (

<div className="container">

<h1>Anna Hotel</h1>

{page === "home" && (

<div className="home">

<h2>Welcome to our hotel</h2>
<p>Book your stay today</p>

<button onClick={()=>setPage("booking")}>
Book a room
</button>

</div>

)}

{page === "booking" && !confirmed && (

<div className="form">

<h2>Hotel Booking</h2>

<input
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
type="date"
value={date}
onChange={(e)=>setDate(e.target.value)}
/>

<select
value={room}
onChange={(e)=>setRoom(e.target.value)}
>

<option>Standard</option>
<option>Deluxe</option>
<option>Suite</option>

</select>

<button onClick={bookRoom}>
Boka
</button>

</div>

)}

{confirmed && (

<h2>Bokningen är bekräftad!</h2>

)}

</div>

);

}

export default App;