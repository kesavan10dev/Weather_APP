import { MdOutlineWaterDrop } from "react-icons/md";
import { LuWind } from "react-icons/lu";
import { IoRainyOutline } from "react-icons/io5";

export default function WeatherDetails({ Weather, rainPercent }) {
  if (!Weather) return null;

  const humidity = Weather.main?.humidity ?? "-";
  const windMph = ((Weather.wind?.speed ?? 0) * 2.23694).toFixed(1);

  return (
    <div className="weatherdetailsdiv">
      <div className="div">
        <MdOutlineWaterDrop className="pht" />
        <p className="name">Humidity</p>
        <p className="percent">{humidity}%</p>
      </div>

      <div className="div">
        <LuWind className="pht" />
        <p className="name">Wind</p>
        <p>{windMph} mph</p>
      </div>

      <div className="div">
        <IoRainyOutline className="pht" />
        <p className="name">Rain</p>
        <p>{rainPercent}%</p>
      </div>
    </div>
  );
}
