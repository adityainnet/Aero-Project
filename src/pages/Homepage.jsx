import React from "react";

const Homepage = () => {
  return (
    <div className="Class1 flex items-center justify-between pt-[30px] font-[neu] px-[35px]">
      <div className="left w-[42%]">
        <h1 className="font-bold text-3xl">
          2.0 Job Ready Al Powered Cohort: Complete Web Development + DSA +
          Gen-Al + Aptitude
        </h1>
        <div className="tags flex items-center gap-[5px]  text-sm m-[10px 0] flex-wrap pt-3 pb-3">
          <h4 className="bg-[var(--gray)] py-[6px] px-[20px] whitespace-nowrap">
            MERN STCAK
          </h4>
          <h4 className="bg-[var(--gray)] py-[6px] px-[20px] whitespace-nowrap">
            DSA IN JS
          </h4>
          <h4 className="bg-[var(--gray)] whitespace-nowrap py-[6px] px-[20px]">
            AI POWERERED
          </h4>
          <h4 className="bg-[var(--gray)] whitespace-nowrap py-[6px] px-[20px]">
            PLACEMENT FOCOUSED
          </h4>
          <h4 className="bg-[var(--gray)] py-[10px] whitespace-nowrap px-[20px]">
            APTITTUDE REASONING
          </h4>
        </div>
        <h3 className="price text-[25px]">
          Price <span className="bg-[var(--green)]">₹5999</span>{" "}
          <span className="bg-[var(--green)] text-[13px] font-bold">
            ₹11999
          </span>
          (+GST)
        </h3>
        <h5>Scratch Card in the End</h5>
        <div>
          <button>Buy Now </button>
          <button>View Syllabus</button>
        </div>
        <h6>
          Batch Starts on <span>15th September</span>
        </h6>
      </div>
      <div className="right w-full lg:w-[45%] flex justify-end">
        <div className="w-full max-w-[500px]">
          <div className="overflow-hidden rounded-xl">
            <img
              className="w-full h-auto object-cover"
              src="https://ik.imagekit.io/sheryians/cohort-3_ekZjBiRzc.jpeg"
              alt=""
            />
          </div>

          <div className="mt-6 space-y-2">
            <h4>
              Language <span>Hinglish</span>
            </h4>
            <h4>
              Certification <span>Yes</span>
            </h4>
            <h4>
              Schedule <span>Mon-Sat</span>
            </h4>
            <h4>
              Total Content <span>250+</span>
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
