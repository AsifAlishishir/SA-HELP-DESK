import { use, useState } from "react";
import Toggle_Btns from "./Toggle_Btns";
import CountBox from "./countBox";
import Card from "./Card";

const IssuesManagement = ({ fetchPromise }) => {
  const [toggleStatus, setTogglestatus] = useState("All");
  const initialData = use(fetchPromise);
  const [data, setData] = useState(initialData);
  //   console.log(data);

  const filterData =
    toggleStatus == "All"
      ? data
      : data.filter((element) => element.status == toggleStatus);

  return (
    <div>
      <CountBox data={data}></CountBox>

      {/* toggle buttons */}
      <Toggle_Btns
        toggleStatus={toggleStatus}
        setTogglestatus={setTogglestatus}
      ></Toggle_Btns>

      {/* cards */}
      {filterData.length == 0 ? (
        <h2 className="font-bold text-shadow-2xs text-center my-9 text-purple-500 text-[35px]">No Data</h2>
      ) : (
        <div className="grid grid-cols-3 gap-[12px] mt-[80px] container mx-auto">
          {filterData.map((issue, ind) => {
            //   console.log(issue);
            return (
              <Card
                key={ind}
                issue={issue}
                data={data}
                setData={setData}
              ></Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default IssuesManagement;
