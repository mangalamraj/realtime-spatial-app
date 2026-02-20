const CanvasComponent = () => {
  return (
    <div className="flex justify-center align-middle items-center">
      <canvas
        id="ctx"
        className="border rounded-md  border-gray-300 w-[95%] m-2"
      ></canvas>
    </div>
  );
};

export default CanvasComponent;
