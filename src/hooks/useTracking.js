import { useState } from "react";

// NOTE: This hook is used by the public tracking page.
// It reads from ShipmentsContext via getShipmentById — so any admin update
// to a shipment's status will be reflected here automatically.
// TODO: replace the mock lookup with a real API call when backend is ready.

export function useTracking(getShipmentById) {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function track(trackingId) {
    setLoading(true);
    setError(null);
    setResult(null);

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1400));

    const data = getShipmentById(trackingId);
    if (data) {
      setResult(data);
    } else {
      setError("Shipment not found");
    }

    setLoading(false);
  }

  function reset() {
    setResult(null);
    setError(null);
  }

  return { result, loading, error, track, reset };
}
