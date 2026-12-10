import { Routes as ReactRouterRoutes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import DashboardLayout from "../layouts/DashboardLayout";
import SignInPage from "../pages/SignInPage";
import SignUpPage from "../pages/SignUpPage";
import AnalyticsPage from "../pages/sidebars/AnalyticsPage";
import PassengersPage from "../pages/sidebars/passengers/PassengersPage";
import DriverPage from "../pages/sidebars/drivers/DriversPage";
import MapPage from "../pages/sidebars/MapPage";
import NotFoundPage from "../pages/NotFoundPage";
//import AuthenticationPage from "@/pages/sidebars/AuthenticationPage";
import PassengerDetail from "@/pages/sidebars/passengers/PassengerDetail";
import DriversDetailPage from "@/pages/sidebars/drivers/DriversDetailPage";
import PassengerRegister from "@/pages/sidebars/passengers/PassengerRegister";
import DriversRegisterPage from "@/pages/sidebars/drivers/DriversRegisterPage";

const Routes = () => {
  return (
    <ReactRouterRoutes>
      <Route path="/signIn" element={<SignInPage />} />
      <Route path="/signUp" element={<SignUpPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="dashboard">
            <Route index element={<AnalyticsPage />} />
          </Route>
          //drivers
          <Route path="drivers">
            <Route index element={<DriverPage />} />
            <Route path="detail/:id" element={<DriversDetailPage />} />
            <Route path="register" element={<DriversRegisterPage />} />
          </Route>
          //passengers
          <Route path="passengers">
            <Route index element={<PassengersPage />} />
            <Route path="detail/:id" element={<PassengerDetail />} />
            <Route path="register" element={<PassengerRegister />} />
          </Route>
          //map
          <Route path="map" element={<MapPage />} />
          //authentication //
          {/*<Route path="authentication" element={<AuthenticationPage />} /> */}
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </ReactRouterRoutes>
  );
};

export default Routes;
