import { Upload } from "lucide-react";
import React from "react";

const App = () => {
  // const uploadImage = (e) => {
  //   const input = e.target;
  //   const files = input.files[0];
  //   console.log(files);
  // };

  return (
    <div className="bg-gray-100 w-full h-screen">
      <div className="w-9/12 h-full flex items-center flex-col gap-7 justify-start mx-auto p-10">
        {/* add images  */}
        <div className="flex items-center flex-col gap-7 justify-center w-full">
          <h1 className="text-4xl font-bold ">Image Storage</h1>
          <button className="flex transition-transform duration-300 hover:scale-105 hover:shadow-xl border-dashed border-2  relative flex-col items-center justify-center bg-[linear-gradient(62deg,_#00c6ff,_#0072ff,_hsl(52.6,_71.13328434412676%,_41.371808415851746%))] bg-amber-500 text-white gap-2 font-semibold text-[17px] w-9/12 h-[150px] rounded-2xl">
            <Upload className="w-12 h-12 " />
            Click me to add an image
            <input
              onChange={uploadImage}
              type="file"
              className="opacity-0 w-full h-full absolute top-0 left-0 cursor-pointer"
            />
          </button>
        </div>
        {/* view images and download it */}
        <div className="grid grid-cols-4 gap-7 w-full">
          <div className="w-full h-[150px] rounded-lg p-5 bg-amber-400"></div>
          <div className="w-full h-[150px] rounded-lg p-5 bg-amber-400"></div>
          <div className="w-full h-[150px] rounded-lg p-5 bg-amber-400"></div>
          <div className="w-full h-[150px] rounded-lg p-5 bg-amber-400"></div>
        </div>
      </div>
    </div>
  );
};

export default App;
