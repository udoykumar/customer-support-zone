import React, { Suspense } from "react";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import Tickets from "./component/Tickets";
import Loader from "./component/Loader";
import { ToastContainer } from "react-toastify";

const fetchIssues = async () => {
  const result = await fetch("/data.json");
  return result.json();
};

const App = () => {
  const fetchPromise = fetchIssues();
  return (
    <div className="bg-[#f5f5f5]">
      <Navbar />

      <Suspense fallback={<Loader />}>
        <Tickets fetchPromise={fetchPromise} />
      </Suspense>
      <Footer />
      <ToastContainer autoClose={2000} theme="dark" />
    </div>
  );
};

export default App;
