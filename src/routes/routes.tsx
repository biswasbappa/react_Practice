import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import MainLayout from "../layouts/mainLayout";
import Home from "../pages/home";

const Routes = () => {
    return (
        <BrowserRouter>
            <RouterRoutes>
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Home />} />
                </Route>
            </RouterRoutes>
        </BrowserRouter>
    );
};

export default Routes;
