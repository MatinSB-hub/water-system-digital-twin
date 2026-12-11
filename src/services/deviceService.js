import api from "./api";

const normalizeDevice = (response) => {
  const payload = response?.data;

  return (
    payload?.data?.device ??
    payload?.device ??
    payload?.data ??
    payload
  );
};

const deviceService = {
  getDevices: async () => {
    const { data } = await api.get("/devices");

    return (
      data?.data?.devices ??
      data?.devices ??
      data?.data ??
      data
    );
  },

  getDeviceById: async (deviceId) => {
    const response = await api.get(`/devices/${deviceId}`);

    return normalizeDevice(response);
  },
};

export default deviceService;