import { useQuery } from "@tanstack/react-query";
import deviceService from "../services/deviceService";

export const useDevices = () => {
  return useQuery({
    queryKey: ["devices"],

    queryFn: deviceService.getDevices,

    staleTime: 30 * 1000,

    refetchInterval: 60 * 1000,

    retry: 1,
  });
};