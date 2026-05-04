import {
  FaAnchor,
  FaArrowDown,
  FaArrowRight,
  FaFileExport,
  FaLocationPin,
  FaMagnifyingGlass,
  FaShip,
} from "react-icons/fa6";
import Input from "../components/inputs/input";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

const Home = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <main className="w-full mt-8 container mx-auto px-4">
      <form className="w-full max-w-5xl mx-auto border px-4 py-4 rounded-3xl shadow-lg border-text/20 flex flex-col md:flex-row md:items-center md:justify-between md:gap-8 h-fit md:min-w-fit md:py-0">
        <h1 className="md:hidden text-xl font-semibold text-primary">
          Search a job
        </h1>
        <Input
          htmlName="job"
          placeholder="Engineer, Electrician..."
          parentClass="w-full"
          icon={FaAnchor}
        />
        <div className="hidden md:block w-full md:w-px h-px md:h-8 bg-text/20" />
        <Input
          htmlName="location"
          placeholder="Dubai, Egypt..."
          parentClass="w-full"
          icon={FaLocationPin}
        />
        <Button
          onClick={() => console.log("button click")}
          className="w-full md:max-w-fit"
        >
          Find Job
        </Button>
      </form>
      <div className=" text-center text-text max-w-2xl mx-auto h-128 my-8 flex flex-col items-center justify-center">
        <h1 className="text-6xl text-primary font-semibold flex gap-2">
          {t("common.title")}
          <FaAnchor />
        </h1>
        <h2 className="text-2xl font-semibold text-text mt-2">
          {t("routes.home.sub_title")}
        </h2>
        <p className="font-medium">{t("routes.home.help")}</p>
        <Button
          className="relative w-full max-w-xs mt-4"
          onClick={() => {
            navigate("/register");
          }}
        >
          {t("routes.home.cta")}
        </Button>
      </div>
      <section className="w-full border-t border-text/20 py-8">
        <h1 className="text-2xl font-semibold text-primary text-center">
          Find your next maritime job
        </h1>
        <div className="flex flex-col lg:flex-row items-center justify-center mt-8 lg:space-x-16 space-y-16 lg:space-y-0">
          <div className="flex flex-col items-center">
            <div className="border w-22 h-22 rounded-full flex items-center justify-center border-primary bg-primary/10">
              <FaMagnifyingGlass size={28} className="fill-primary" />
            </div>
            <h1 className="mt-2 font-semibold text-lg text-primary">
              Search a job
            </h1>
          </div>

          <FaArrowRight size={32} className="fill-primary hidden lg:block" />
          <FaArrowDown size={32} className="fill-primary lg:hidden" />

          <div className="flex flex-col items-center">
            <div className="border w-22 h-22 rounded-full flex items-center justify-center border-primary bg-primary/10">
              <FaFileExport size={28} className="fill-primary" />
            </div>
            <h1 className="mt-2 font-semibold text-lg text-primary">
              Apply in minutes
            </h1>
          </div>

          <FaArrowRight size={32} className="fill-primary hidden lg:block" />
          <FaArrowDown size={32} className="fill-primary lg:hidden" />

          <div className="flex flex-col items-center">
            <div className="border w-22 h-22 rounded-full flex items-center justify-center border-primary bg-primary/10">
              <FaShip size={28} className="fill-primary" />
            </div>
            <h1 className="mt-2 font-semibold text-lg text-primary">
              Start your voyage
            </h1>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
