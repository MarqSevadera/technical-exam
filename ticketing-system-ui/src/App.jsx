import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import TicketManager from "./components/TicketManager";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TicketManager />
    </QueryClientProvider>
  );
}

export default App;
