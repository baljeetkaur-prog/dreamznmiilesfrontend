import { Routes, Route } from 'react-router-dom';
import Home from './Home';
import Destinations from './Destinations';
import DestinationDetail from './Destinationdetail';  // import the detail page component
import Hotels from './Hotels';
import Hoteldetail from './Hoteldetail';
import Visa from './Visa';
import Visadetail from './Visadetail';
import Flightsearch from './Flightsearch';
import Flightresults from './Flightresult';
import Adminlogin from './Adminlogin';
import AdminDashboard from './Admindashboard';
import Adminpackages from './Adminpackages';
import Adminpackageupdate from './Adminpackageupdate';
import Adminhotels from './Adminhotels';
import Adminhotelsupdate from './Adminhotelsupdate';
import Adminvisa from './Adminvisa';
import Adminvisaupdate from './Adminvisaupdate';
import Adminflights from './Adminflights';
import Adminflightupdate from './Adminflightupdate';
import About from './About';
import Contact from './Contact';
import Adminqueries from './Adminqueries';
import Bookingform from './Bookingform';
import ProtectedRoute from "./ProtectedRoute";
import Notfound from './Notfound';
import Adminchangepassword from './Adminchangepassword';
import Privacypolicy from './Privacypolicy';
import Termsconditions from './Termsconditions';
import Refundpolicy from './Refundpolicy';
import Adminactivities from './Adminactivities';
import Adminactivitiesupdate from './Adminactivitiesupdate';
import Activities from './Activities';
import Activitydetail from './Activitydetail';
import AdminVisaDocuments from './Visadocuments';
import Visadocuments from './Visadocuments';
import Admincontactqueries from './Admincontactqueries';

const Siteroutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/destinations" element={<Destinations />} />
      
      {/* Add this route for destination detail with dynamic id */}
     <Route path="/destination/:slug" element={<DestinationDetail />} />

      <Route path="/hotels" element={<Hotels/>}/>
      <Route path="/hotels/:id" element={<Hoteldetail/>}/>
      <Route path="/visa" element={<Visa/>}/>
      <Route path="/visa/:id" element={<Visadetail/>}/>
      <Route path="/flightsearch" element={<Flightsearch/>}/>
      <Route path="/flightresult" element={<Flightresults/>}/>
      <Route path="/activities" element={<Activities/>}/>
      <Route path="/activities/:id" element={<Activitydetail/>}/>
      <Route path="/adminlogin" element={<Adminlogin/>}/>
      <Route 
  path="/admindashboard" 
  element={
    <ProtectedRoute>
      <AdminDashboard />
    </ProtectedRoute>
  } 
/>
     <Route 
  path="/adminpackages" 
  element={
    <ProtectedRoute>
      <Adminpackages />
    </ProtectedRoute>
  } 
/>
     <Route 
  path="/adminpackageupdate" 
  element={
    <ProtectedRoute>
      <Adminpackageupdate />
    </ProtectedRoute>
  } 
/>
      <Route path="/adminpackages/update/:id" element={<Adminpackages/>}/>
     <Route 
  path="/adminhotels" 
  element={
    <ProtectedRoute>
      <Adminhotels />
    </ProtectedRoute>
  } 
/>
     <Route 
  path="/adminactivities" 
  element={
    <ProtectedRoute>
      <Adminactivities />
    </ProtectedRoute>
  } 
/>
     <Route 
  path="/adminactivitiesupdate" 
  element={
    <ProtectedRoute>
      <Adminactivitiesupdate />
    </ProtectedRoute>
  } 
/>
   <Route path="/adminactivities/:id" element={<Adminactivities/>}/>
     <Route 
  path="/adminhotelsupdate" 
  element={
    <ProtectedRoute>
      <Adminhotelsupdate />
    </ProtectedRoute>
  } 
/>
       <Route path="/adminhotels/:id" element={<Adminhotels/>}/>
      <Route 
  path="/adminvisa" 
  element={
    <ProtectedRoute>
      <Adminvisa />
    </ProtectedRoute>
  } 
/>
       <Route 
  path="/adminvisaupdate" 
  element={
    <ProtectedRoute>
      <Adminvisaupdate />
    </ProtectedRoute>
  } 
/>
        <Route path="/adminvisa/:id" element={<Adminvisa/>}/>
       <Route 
  path="/adminflights" 
  element={
    <ProtectedRoute>
      <Adminflights />
    </ProtectedRoute>
  } 
/>
       <Route 
  path="/adminflightupdate" 
  element={
    <ProtectedRoute>
      <Adminflightupdate />
    </ProtectedRoute>
  } 
/>
         <Route path="/adminflights/:id" element={<Adminflights/>}/>
         <Route path="/about" element={<About/>}/>
         <Route path="/contact" element={<Contact/>}/>
        <Route 
  path="/adminqueries" 
  element={
    <ProtectedRoute>
      <Adminqueries />
    </ProtectedRoute>
  } 
/>
        <Route 
  path="/adminchangepassword" 
  element={
    <ProtectedRoute>
      <Adminchangepassword />
    </ProtectedRoute>
  } 
/>
        <Route 
  path="/adminvisadocuments" 
  element={
    <ProtectedRoute>
      <Visadocuments />
    </ProtectedRoute>
  } 
/>
<Route 
  path="/admincontactqueries" 
  element={
    <ProtectedRoute>
      <Admincontactqueries />
    </ProtectedRoute>
  } 
/>
         <Route path="/bookingform" element={<Bookingform/>}/>
         <Route path="/privacy-policy" element={<Privacypolicy/>}/>
         <Route path="/terms-conditions" element={<Termsconditions/>}/>
         <Route path="/refund-policy" element={<Refundpolicy/>}/>
         <Route path="*" element={<Notfound />} />
    </Routes>
    
  );
};

export default Siteroutes;
