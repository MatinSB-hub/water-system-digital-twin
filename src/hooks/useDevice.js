import { useQuery } from "@tanstack/react-query";
import deviceService from "../services/deviceService";

export const useDevice = (deviceId) => {
  return useQuery({
    queryKey: ["device", deviceId],

    queryFn: () => deviceService.getDeviceById(deviceId),

    enabled: Boolean(deviceId),

    staleTime: 60 * 1000,

    refetchInterval: 60 * 1000,

    retry: 1,
  });
};
