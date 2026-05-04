import { ThreeDots } from "react-loader-spinner";
const Loader = () => {
  return (
    <div className="h-screen w-full flex items-center justify-center">
      <ThreeDots
        height={80}
        width={80}
        color="#1D4ED8"
        radius={9}
        ariaLabel="three-dots-loading"
      />
    </div>
  );
};

export default Loader;
