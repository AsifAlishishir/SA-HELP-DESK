const Toggle_Btns = ({toggleStatus, setTogglestatus}) => {
    return (
        <div>
            <div className="text-right container mx-auto ">
        <button
          onClick={() => setTogglestatus("All")}
          className={`toggle-btn rounded-l-md ${
            toggleStatus == "All" && "!bg-purple-500 !text-white"
          }`}
        >
          All
        </button>
        <button
          onClick={() => setTogglestatus("Pending")}
          className={`toggle-btn ${
            toggleStatus == "Pending" && "!bg-purple-500 !text-white"
          }`}
        >
          Pending
        </button>
        <button
          onClick={() => setTogglestatus("Submitted")}
          className={`toggle-btn ${
            toggleStatus == "Submitted" && "!bg-purple-500 !text-white"
          }`}
        >
          Submitted
        </button>
        <button
          onClick={() => setTogglestatus("Reviewed")}
          className={`toggle-btn rounded-r
        -md ${toggleStatus == "Reviewed" && "!bg-purple-500 !text-white"}`}
        >
          Reviewed
        </button>
      </div>
        </div>
    );
};

export default Toggle_Btns;