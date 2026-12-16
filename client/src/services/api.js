import api from "../api/axios";

export const searchHotelsApi = async (params) => {
  const { data } = await api.get("/hotels", { params });
  return Array.isArray(data) ? data : data.data || [];
};

export const createBookingApi = async (payload) => {
  const { data } = await api.post("/bookings", payload);
  return data;
};

export const getMyBookingsApi = async () => {
  const { data } = await api.get("/bookings/my");
  return data.bookings || [];
};

export const cancelBookingApi = async (bookingId) => {
  const { data } = await api.patch(`/bookings/${bookingId}/cancel`);
  return data;
};

export const submitEnquiryApi = async (payload) => {
  const { data } = await api.post("/enquiries", payload);
  return data;
};
