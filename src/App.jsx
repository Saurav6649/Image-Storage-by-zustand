import { Download, Trash2, Upload } from "lucide-react";
// import React, { createElement } from "react";

import { uploadImage } from "./store/uploadImage";
const Mbsize = 5 * 1024 * 1024;
const App = () => {
  const { Image, setImage, DeleteImages } = uploadImage();

  const handleuploadImage = (e) => {
    const input = e.target;
    const file = input.files[0];

    // image type check
    if (!file.type.startsWith("image/"))
      return alert("only image should be allowed");

    // image size check
    if (file.size > Mbsize)
      return alert("file size does not allowed maximum size 5mb");

    // convert image into binary
    const filereader = new FileReader();
    filereader.readAsDataURL(file);
    filereader.onload = () => {
      setImage({
        id: Date.now(),
        name: file.name,
        size: file.size,
        binary: filereader.result,
        createdAt: new Date(),
      });
      alert("image uploaded successfully");
    };
    // console.log(file);
  };

  const handleDownload = (link) => {
    // console.log(link);

    const a = document.createElement("a");
    a.href = link;
    a.target = "_blank";
    a.download = "image.jpg"; // optional file name

    document.body.appendChild(a); // important
    a.click();
    document.body.removeChild(a);
  };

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
              onChange={handleuploadImage}
              type="file"
              className="opacity-0 w-full h-full absolute top-0 left-0 cursor-pointer"
            />
          </button>
        </div>
        {/* view images and download it */}
        <div className="grid grid-cols-4 gap-7 w-full">
          {Image.map((item, index) => (
            <div
              key={index}
              className="w-full transition-transform duration-300 hover:shadow-lg border-gray-200 border flex flex-col  pb-2 bg-white  overflow-hidden rounded-lg "
            >
              <div className="w-full h-[180px] overflow-hidden">
                <img
                  src={item.binary}
                  className="w-full transition-transform duration-300 hover:scale-110 object-cover h-full"
                  alt=""
                />
              </div>
              <div className="p-4 flex items-center gap-3">
                <button
                  onClick={() => handleDownload(item.binary)}
                  className="px-2 py-2 transition-transform duration-300 hover:scale-110 cursor-pointer font-semibold text-white rounded-lg bg-amber-500"
                >
                  <Download className="w-5 h-5" />
                </button>
                <button
                  onClick={() => DeleteImages(item.id)}
                  className="px-2 py-2 transition-transform duration-300 hover:scale-110 cursor-pointer font-semibold text-white rounded-lg bg-amber-500"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
