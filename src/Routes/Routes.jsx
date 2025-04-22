import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import ErrorPage from "../Pages/ErrorPage";
import Home from "../Pages/Home";
import Blogs from "../Pages/Blogs";
import Bookings from "../Pages/Bookings";
import LawyerDetails from "../Pages/LawyerDetails";
import Spinner from "../Pages/Spinner";
import DetailsErrorPage from "../Pages/DetailsErrorPage";

export const router =createBrowserRouter([
  {
    path:'/',
    element:<MainLayout></MainLayout>,
    errorElement:<ErrorPage></ErrorPage>,
    children:[
        {
            path:'/',
            element:<Home></Home>,
            loader:()=>fetch('../lawyer.json'),
            hydrateFallbackElement:<Spinner></Spinner>
        },
        {
            path:'/blogs',
            element:<Blogs></Blogs>,
            loader:()=>fetch('../blogs.json'),
            hydrateFallbackElement:<Spinner></Spinner>
        },
        {
            path:'/bookings',
            element:<Bookings></Bookings>,
            hydrateFallbackElement:<Spinner></Spinner>
        },
        {
            path:'/lawyer-details/:id',
            element:<LawyerDetails></LawyerDetails>,
            loader:()=>fetch('../lawyer.json'),
            hydrateFallbackElement:<Spinner></Spinner>,
            errorElement:<DetailsErrorPage></DetailsErrorPage>
            
        }
    ]
    
  }
])