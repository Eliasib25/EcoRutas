import { Redirect } from "expo-router";
import React from "react";

import { useAuthStore } from "@/presentation/store/use-auth";

const App = () => {
  const { status } = useAuthStore();

  if (status === "checking") return null;

  return (
    <Redirect
      href={status === "authenticated" ? "/(drawer)/map" : "/auth/Login"}
    />
  );
};

export default App;
