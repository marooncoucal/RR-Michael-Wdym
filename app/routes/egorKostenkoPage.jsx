import { Link } from "react-router";
import EgorKoPageCon from "../components/forEgorKoPage/pageConEK";

export default function EgorKostenkoPage() {
  return (
    <div className="MartinPageMainContainer w-full h-full">
      {/* <Link to={"/"} className="text-esc-pink underline">Back to Main</Link> */}
      <div className="font-yf-giga text-4xl">Egor Kostenko Page</div>
      <EgorKoPageCon />
    </div>
  )
}