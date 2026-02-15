import { createBrowserRouter } from "react-router-dom";
import LeadsPage from "../features/leads/LeadsPage";
import LeadDetailPage from "../features/leads/LeadDetailPage";
import Layout from "../components/layout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <LeadsPage />,
      },
      {
        path: "leads",
        element: <LeadsPage />,
      },
      {
        path: "leads/:id",
        element: <LeadDetailPage />,
      },
    ]
  },
]);

