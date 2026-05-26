import { useQuery } from "@tanstack/react-query";

import { getUserRoute } from "@/core/schedule/actions/get-user-route";

export const useUserRouteQuery = () => {
  return useQuery({
    queryKey: ["user-route"],
    queryFn: async () => {
      const result = await getUserRoute();
      if (!result.ok || !result.route) {
        throw new Error(result.message || "No fue posible cargar la ruta");
      }
      return result.route;
    },
    retry: false,
  });
};
