import axios from "axios";

const getFallbackHotels = (destination) => {
  const city = destination || "Mumbai";
  return [
    {
      id: "fb-1",
      name: `Grand Hyatt ${city}`,
      address: `${city}, City Center`,
      price: { amount: 6500, currency: "INR" },
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "fb-2",
      name: `Taj Palace ${city}`,
      address: `Heritage Boulevard, ${city}`,
      price: { amount: 14500, currency: "INR" },
      image:
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "fb-3",
      name: `YatraNext Boutique Resort ${city}`,
      address: `Lakeside Promenade, ${city}`,
      price: { amount: 4200, currency: "INR" },
      image:
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=600&q=80",
    },
  ];
};

export const searchHotels = async (req, res) => {
  const { destination, checkin, checkout, adults, rooms } = req.query;
  const searchQuery = destination?.trim() || "Mumbai";
  const rapidApiKey = process.env.RAPIDAPI_KEY;
  const rapidApiHost =
    process.env.RAPIDAPI_HOST || "booking-com15.p.rapidapi.com";

  if (!rapidApiKey) {
    return res.json(getFallbackHotels(searchQuery));
  }

  try {
    const destRes = await axios.request({
      method: "GET",
      url: `https://${rapidApiHost}/api/v1/hotels/searchDestination`,
      params: { query: searchQuery },
      headers: {
        "x-rapidapi-key": rapidApiKey,
        "x-rapidapi-host": rapidApiHost,
      },
      timeout: 8000,
    });

    const destData = destRes.data?.data?.[0];
    const destId = destData?.dest_id || "-2092174";
    const searchType = destData?.search_type || "CITY";

    const hotelRes = await axios.request({
      method: "GET",
      url: `https://${rapidApiHost}/api/v1/hotels/searchHotels`,
      params: {
        dest_id: destId,
        search_type: searchType,
        arrival_date: checkin || "2026-08-12",
        departure_date: checkout || "2026-08-15",
        adults: adults || "2",
        room_qty: rooms || "1",
        currency_code: "INR",
      },
      headers: {
        "x-rapidapi-key": rapidApiKey,
        "x-rapidapi-host": rapidApiHost,
      },
      timeout: 8000,
    });

    const hotelsList =
      hotelRes.data?.data?.hotels || hotelRes.data?.data?.result || [];

    if (!hotelsList.length) {
      return res.json(getFallbackHotels(searchQuery));
    }

    const formattedHotels = hotelsList.map((item) => {
      const property = item.property || item;
      return {
        id: property.id || property.hotel_id,
        name: property.name || property.hotel_name,
        address: `${searchQuery}, India`,
        price: {
          amount: property.priceBreakdown?.grossPrice?.value
            ? Math.round(property.priceBreakdown.grossPrice.value)
            : 4800,
          currency: "INR",
        },
        image:
          property.photoUrls?.[0] ||
          property.max_photo_url ||
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
      };
    });

    return res.json(formattedHotels);
  } catch (error) {
    console.error("Hotel API Error:", error.response?.data || error.message);
    return res.json(getFallbackHotels(searchQuery));
  }
};
