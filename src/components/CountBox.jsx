const CountBox = ({ data }) => {
  // console.log(data);

  const pendingData = data.filter((element) => element.status == "Pending");
  const submittedData = data.filter((element) => element.status == "Submitted");
  const reviewedData = data.filter((element) => element.status == "Reviewed");

  // console.log({ pendingData, submittedData, reviewedData });
  return (
    <div>
      {/* cardbox */}
      <div className="grid grid-cols-3 gap-[30px] my-12 container mx-auto">
        <div className="rounded-md p-7 text-white h-[250px] bg-gray-600 flex flex-col items-center justify-center">
          <h2 className="font-bold text-[35px]">Pending</h2>
          <p className="font-semibold text-[22px]">{pendingData.length}</p>
        </div>
        <div className="rounded-md p-7 text-white h-[250px] bg-purple-600 flex flex-col items-center justify-center">
          <h2 className="font-bold text-[35px]">Submitted</h2>
          <p className="font-semibold text-[22px]">{submittedData.length}</p>
        </div>
        <div className="rounded-md p-7 text-white h-[250px] bg-teal-600 flex flex-col items-center justify-center">
          <h2 className="font-bold text-[35px]">Reviewed</h2>
          <p className="font-semibold text-[22px]">{reviewedData.length}</p>
        </div>
      </div>
    </div>
  );
};

export default CountBox;
