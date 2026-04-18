import React from 'react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Route, Routes } from 'react-router-dom';
import Summary from './Summary';
import Orders from './Orders';
import Holdings from './Holdings';
import Positions from './Positions';
import Funds from './Funds';
import Apps from './Apps';
import WatchList from './WatchList';
import { GeneralContextProvider } from './GeneralContext';
import ProtectedRoute from './protectedRoute';


const Dashboard = () => {
    
  const navigate = useNavigate();

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
    }

  }, [navigate]);
    return ( 
        <div className="dashboard-container">
         <GeneralContextProvider >
             <WatchList />
         </GeneralContextProvider>
   
        <div className='content'>
         <Routes>
            {/* <Route exact path="/dashboard" element={<ProtectedRoute><Summary/></ProtectedRoute>} /> */}
            <Route index element={<Summary/>} />           
            <Route path="/orders" element={<Orders/>} />
            <Route path="/holdings"  element={<Holdings/>} />
            <Route path="/positions"  element={<Positions/>} />
            <Route path="/funds"  element={<Funds/>} />
            <Route path="/apps"  element={<Apps/>} />
         </Routes>
        </div>    
        </div>
     );
}

export default Dashboard;