import React, { use, useEffect, useState } from "react";
import Container from "./Container";
import Banner from "./Banner";
import Card from "./Card";
import Status from "./Status";
import Resolved from "./Resolved";

const Tickets = ({ fetchPromise }) => {
  const initialData = use(fetchPromise);
  const [progressCount, setProgressCount] = useState([]);
  const [resolvedCount, setResolveCount] = useState([]);

  const [data, setData] = useState(initialData);
  const filterProgress = data.filter((data) => data.status === "In Progress");

  const filterComplete = data.filter(
    (complete) => complete.status === "Complete"
  );
  useEffect(() => {
    setProgressCount(filterProgress.length);
    setResolveCount(filterComplete.length);
  }, [data]);
  const filterBoth = data.filter(
    (data) => data.status === "In Progress" || data.status === "Open"
  );
  return (
    <Container>
      <Banner progressCount={progressCount} resolvedCount={resolvedCount} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 my-16 h-full w-full">
        <div className="col-span-9 mx-3">
          <h1 className="text-2xl font-bold text-gray-500">Customer Tickets</h1>
          <div className="grid grid-cols-1 md:grid-cols-2">
            {filterBoth.map((ticket) => (
              <Card
                key={ticket.id}
                data={data}
                setData={setData}
                ticket={ticket}
                setProgressCount={setProgressCount}
              />
            ))}
          </div>
        </div>
        <div className=" col-span-3 mx-3">
          <div className="bg-slate-200 p-5 rounded-lg">
            <h1 className="text-2xl text-gray-700 font-bold my-3">
              Task Status
            </h1>
            {filterProgress.length === 0 && (
              <h4 className="text-lg rounded-lg px-4 py-4 font-semibold">
                No tickets are currently In-Progress
              </h4>
            )}

            {filterProgress.map((status) => (
              <Status status={status} data={data} setData={setData} />
            ))}
          </div>
          <div className="bg-slate-200 p-5 mt-5 rounded-xl">
            <h1 className="text-2xl text-gray-700 font-bold my-3">
              Resolved Task
            </h1>
            {filterComplete.length === 0 && (
              <h4 className="text-lg font-semibold rounded-lg px-4 py-4 ">
                Resolved Task not found
              </h4>
            )}
            {filterComplete.map((complete) => (
              <Resolved complete={complete} />
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Tickets;
