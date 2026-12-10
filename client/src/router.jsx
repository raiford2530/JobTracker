import { createBrowserRouter } from "react-router";
import AppLayout from './Layouts/AppLayout'
import Home from './pages/Home/Home'
import Dashboard from "./pages/Dashboard/Dashboard";
import Applications from './pages/Applications/Applications'
import NewApplication from './pages/NewApplication/NewApplication'
import EditApplication from './pages/EditApplication/EditApplication'
import NotFound from './pages/Errors/NotFound'
import ApplicationDetails from './pages/ApplicationDetails/ApplicationDetails'

export const router = createBrowserRouter([
    {
        Component: AppLayout,

        children: [
            {
                path: "/",
                Component: Dashboard
            },
            {
                path: "applications",
                children: [
                    {
                        index: true,
                        Component: Applications
                    },
                    {
                        path: "new",
                        Component: NewApplication
                    },
                    {
                        path: ":applicationId",
                        Component: ApplicationDetails
                    },
                    {
                        path: ":applicationId/edit",
                        Component: EditApplication
                    }
                ]
            },
            {
                path: "*",
                Component: NotFound
            }
        ]
    }
])