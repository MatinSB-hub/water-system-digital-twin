import api from "./api";

const deviceService = {
  getDevices: async () => {
    const { data } = await api.get("/devices");
    return data;
  },

  getDeviceById: async (deviceId) => {
    const { data } = await api.get(`/devices/${deviceId}`);
    return data;
  },
};

export default deviceService;
