import { useState } from "react";
import Table from "react-bootstrap/Table";
import { AiOutlineDelete } from "react-icons/ai";
import { Link } from "react-router-dom";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  return (
    <>
      {bookings.length > 0 ? (
        <Table striped bordered hover size="sm" style={{ marginTop: "80px", width: "90%", margin: "80px auto" }} responsive>
          <thead>
            <tr>
              <th>Room type</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Capactiy</th>
              <th>Price</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <>
                  <td>{booking.type}</td>
                  <td>{booking.startDate}</td>
                  <td>{booking.endDate}</td>
                  <td>{booking.capacity}</td>
                  <td>{booking.totalPrice}</td>
                  <td>{booking.status}</td>
                  <td><AiOutlineDelete color="red" /></td>
                </>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <div className="container roomerror">
          <div className="row">
            <div className="col-md-6 col-12 mx-auto">
              <div className="card shadow-lg  p-4 error">
                <h1 className="text-center display-4">No bookings.</h1>
                <h3 className="text-center p-3">Click below to start Booking!.</h3>
                <Link to="/rooms" className="btn btn-warning mt-4 start-booking-btn ">Start Booking</Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MyBookings;