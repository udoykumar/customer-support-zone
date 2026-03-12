import React from "react";
import { toast } from "react-toastify";

const Status = ({ status, data, setData }) => {
  const currentData = data.filter((statusData) => statusData.id !== status.id);
  const handleComplete = () => {
    status.status = "Complete";
    setData([...currentData, status]);
    toast.success("Completed");
  };
  return (
    <div>
      <div className="bg-white shadow-md p-3 mb-2 rounded-lg ">
        <h2 className="py-2  font-semibold text-lg">{status.title}</h2>
        <button
          onClick={handleComplete}
          className="py-2 px-4 w-full bg-green-600 text-white rounded-lg cursor-pointer text-lg font-semibold hover:bg-green-500 "
        >
          Complete
        </button>
      </div>
    </div>
  );
};

export default Status;
