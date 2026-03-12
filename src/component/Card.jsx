import React from "react";
import { CiCalendar } from "react-icons/ci";
import { toast } from "react-toastify";

const Card = ({ ticket, data, setData }) => {
  const currentData = data.filter((statusData) => statusData.id !== ticket.id);

  const statusChange = () => {
    if (ticket.status == "Open") {
      ticket.status = "In Progress";
      setData([...currentData, ticket]);
      toast.info(`${ticket.customer}'s ticket is now In-Progress.`);
    } else if (ticket.status == "In Progress") {
      toast.warning(`${ticket.customer} already exist`);
    }
  };

  return (
    <>
      <div
        onClick={statusChange}
        className="bg-white p-5 m-4 rounded-2xl cursor-pointer shadow hover:shadow-md"
      >
        <div className="flex justify-between items-center">
          <p className="text-xl font-bold">{ticket.title}</p>
          <button
            className={`${
              ticket.status == "Open"
                ? "bg-green-300 text-green-600"
                : "bg-yellow-300 text-yellow-600"
            } px-4 py-2 rounded-full flex items-center`}
          >
            <div
              className={`${
                ticket.status == "Open" ? "bg-green-600" : "bg-yellow-600"
              }  flex items-center w-4 h-4 mr-1 rounded-full`}
            ></div>
            {ticket.status}
          </button>
        </div>
        <p className="text-gray-500">{ticket.description}</p>
        <div className="flex justify-between items-center">
          <div className="flex gap-9">
            <p
              className="text-gray-500
              "
            >
              #{ticket.id}
            </p>
            <p
              className={`${
                ticket.priority == "High"
                  ? "text-red-600"
                  : ticket.priority == "Medium"
                  ? "text-yellow-500"
                  : "text-green-500"
              } font-semibold`}
            >
              {ticket.priority}
            </p>
          </div>
          <div className="flex gap-5">
            <p className="text-gray-500">{ticket.customer}</p>
            <p className="flex items-center gap-2 text-gray-500">
              <CiCalendar />
              {ticket.createdAt}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Card;
