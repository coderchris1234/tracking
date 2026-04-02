import { createContext, useContext, useState } from "react";
import { mockShipments } from "../data/mockTracking";

// Convert the mockShipments object into a flat array for the admin table,
// keeping the full detail object (with timeline) for the tracking page.
// Both the admin and public pages read from this same list.
const initialShipments = [
  {
    id: "TRK001234567",
    customer: "James Okafor",
    origin: "Lagos, NG",
    dest: "Accra, GH",
    status: "In Transit",
    weight: "3.2 kg",
    date: "Mar 31, 2026",
    carrier: "DHL",
    currentLocation: "Dallas, TX",
    estimatedDelivery: "April 2, 2026",
    timeline: mockShipments["TRK001234567"].timeline,
  },
  {
    id: "TRK987654321",
    customer: "Amina Diallo",
    origin: "Nairobi, KE",
    dest: "Cairo, EG",
    status: "Delivered",
    weight: "1.5 kg",
    date: "Mar 30, 2026",
    carrier: "FedEx",
    currentLocation: "Cairo, EG",
    estimatedDelivery: "Mar 30, 2026",
    timeline: mockShipments["TRK987654321"].timeline,
  },
  {
    id: "TRK555000111",
    customer: "Chidi Nwosu",
    origin: "Abuja, NG",
    dest: "London, UK",
    status: "Processing",
    weight: "5.0 kg",
    date: "Mar 31, 2026",
    carrier: "ShipEngine",
    currentLocation: "Seattle, WA",
    estimatedDelivery: "Apr 5, 2026",
    timeline: mockShipments["TRK555000111"].timeline,
  },
  {
    id: "TRK112233445",
    customer: "Fatima Al-Amin",
    origin: "Dubai, AE",
    dest: "Lagos, NG",
    status: "In Transit",
    weight: "2.1 kg",
    date: "Mar 29, 2026",
    carrier: "DHL",
    currentLocation: "Cairo, EG",
    estimatedDelivery: "Apr 3, 2026",
    timeline: [
      { step: "Ordered",          date: "Mar 27, 2026", time: "10:00 AM", location: "Dubai, AE",  completed: true,  active: false },
      { step: "Shipped",          date: "Mar 28, 2026", time: "02:00 PM", location: "Dubai, AE",  completed: true,  active: false },
      { step: "In Transit",       date: "Mar 29, 2026", time: "09:00 AM", location: "Cairo, EG",  completed: false, active: true  },
      { step: "Out for Delivery", date: "—",            time: "—",        location: "Lagos, NG",  completed: false, active: false },
      { step: "Delivered",        date: "—",            time: "—",        location: "Lagos, NG",  completed: false, active: false },
    ],
  },
  {
    id: "TRK998877665",
    customer: "Kwame Mensah",
    origin: "Accra, GH",
    dest: "New York, US",
    status: "Delivered",
    weight: "0.8 kg",
    date: "Mar 28, 2026",
    carrier: "FedEx",
    currentLocation: "New York, US",
    estimatedDelivery: "Mar 28, 2026",
    timeline: [
      { step: "Ordered",          date: "Mar 24, 2026", time: "08:00 AM", location: "Accra, GH",     completed: true, active: false },
      { step: "Shipped",          date: "Mar 25, 2026", time: "11:00 AM", location: "Accra, GH",     completed: true, active: false },
      { step: "In Transit",       date: "Mar 26, 2026", time: "06:00 PM", location: "London, UK",    completed: true, active: false },
      { step: "Out for Delivery", date: "Mar 28, 2026", time: "09:00 AM", location: "New York, US",  completed: true, active: false },
      { step: "Delivered",        date: "Mar 28, 2026", time: "03:00 PM", location: "New York, US",  completed: true, active: true  },
    ],
  },
  {
    id: "TRK334455667",
    customer: "Ngozi Adeyemi",
    origin: "Lagos, NG",
    dest: "Paris, FR",
    status: "Out for Delivery",
    weight: "4.4 kg",
    date: "Mar 27, 2026",
    carrier: "DHL",
    currentLocation: "Paris, FR",
    estimatedDelivery: "Apr 1, 2026",
    timeline: [
      { step: "Ordered",          date: "Mar 25, 2026", time: "09:00 AM", location: "Lagos, NG",  completed: true,  active: false },
      { step: "Shipped",          date: "Mar 26, 2026", time: "01:00 PM", location: "Lagos, NG",  completed: true,  active: false },
      { step: "In Transit",       date: "Mar 27, 2026", time: "10:00 AM", location: "London, UK", completed: true,  active: false },
      { step: "Out for Delivery", date: "Apr 1, 2026",  time: "08:00 AM", location: "Paris, FR",  completed: false, active: true  },
      { step: "Delivered",        date: "—",            time: "—",        location: "Paris, FR",  completed: false, active: false },
    ],
  },
  {
    id: "TRK776655443",
    customer: "Seun Balogun",
    origin: "Ibadan, NG",
    dest: "Toronto, CA",
    status: "On Hold",
    weight: "6.2 kg",
    date: "Mar 26, 2026",
    carrier: "ShipEngine",
    currentLocation: "Ibadan, NG",
    estimatedDelivery: "Apr 6, 2026",
    timeline: [
      { step: "Ordered",          date: "Mar 26, 2026", time: "07:00 AM", location: "Ibadan, NG", completed: true,  active: true  },
      { step: "Shipped",          date: "—",            time: "—",        location: "—",          completed: false, active: false },
      { step: "In Transit",       date: "—",            time: "—",        location: "—",          completed: false, active: false },
      { step: "Out for Delivery", date: "—",            time: "—",        location: "—",          completed: false, active: false },
      { step: "Delivered",        date: "—",            time: "—",        location: "—",          completed: false, active: false },
    ],
  },
  {
    id: "TRK221100998",
    customer: "Aisha Musa",
    origin: "Kano, NG",
    dest: "Berlin, DE",
    status: "Processing",
    weight: "1.9 kg",
    date: "Mar 25, 2026",
    carrier: "FedEx",
    currentLocation: "Kano, NG",
    estimatedDelivery: "Apr 4, 2026",
    timeline: [
      { step: "Ordered",          date: "Mar 25, 2026", time: "11:00 AM", location: "Kano, NG", completed: true,  active: true  },
      { step: "Shipped",          date: "—",            time: "—",        location: "—",        completed: false, active: false },
      { step: "In Transit",       date: "—",            time: "—",        location: "—",        completed: false, active: false },
      { step: "Out for Delivery", date: "—",            time: "—",        location: "—",        completed: false, active: false },
      { step: "Delivered",        date: "—",            time: "—",        location: "—",        completed: false, active: false },
    ],
  },
];

const ShipmentsContext = createContext(null);

export function ShipmentsProvider({ children }) {
  const [shipments, setShipments] = useState(initialShipments);

  // Add a new shipment
  function addShipment(shipment) {
    setShipments((prev) => [shipment, ...prev]);
  }

  // Update an existing shipment (admin edits status, location, etc.)
  function updateShipment(updatedShipment) {
    setShipments((prev) =>
      prev.map((s) => (s.id === updatedShipment.id ? updatedShipment : s))
    );
  }

  // Delete a shipment
  function deleteShipment(id) {
    setShipments((prev) => prev.filter((s) => s.id !== id));
  }

  // Look up a single shipment by tracking ID (used by the public tracking page)
  function getShipmentById(id) {
    return shipments.find((s) => s.id === id.toUpperCase()) || null;
  }

  return (
    <ShipmentsContext.Provider value={{ shipments, addShipment, updateShipment, deleteShipment, getShipmentById }}>
      {children}
    </ShipmentsContext.Provider>
  );
}

export function useShipments() {
  return useContext(ShipmentsContext);
}
