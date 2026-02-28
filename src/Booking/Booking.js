// import "./Booking.css";
// function Booking() {
//   function submitForm(e){
//     e.preventDefault();
//     alert("Booking Successful");
//   }
//   return (
//     <div>
//       <h2>Booking</h2>
//       <form onSubmit={submitForm}>
//       <input type="text" placeholder="Name" /><br /><br />
//       <input type="date" /><br /><br />
//       <input type="date" /><br /><br />
//       <select>
//         <option>Select Room Type</option>
//         <option>Single</option>
//         <option>Double</option>
//         <option>Deluxe</option>
//       </select><br /><br />
//       <button type="Book Now">Book Now</button>
//       </form>
//     </div>
//   );
// }
// export default Booking;

import "./Booking.css";

function Booking() {

  function submitForm(e) {
    e.preventDefault();
    alert("Booking Successful");
  }

  return (
    <div className="booking">
      <h2>Booking</h2>

      <form onSubmit={submitForm}>
        <label>Name</label>
        <input type="text" placeholder="Enter Name" required />

        <label>Check-in Date</label>
        <input type="date" required />

        <label>Check-out Date</label>
        <input type="date" required />

        <label>Room Type</label>
        <select required>
          <option value="">Select Room Type</option>
          <option>Single</option>
          <option>Double</option>
          <option>Deluxe</option>
        </select>

        <button type="submit">Book Now</button>
      </form>
    </div>
  );
}

export default Booking;
