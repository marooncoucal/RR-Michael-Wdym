import { Link } from "react-router";
import BigTestBlock from "../components/forMartinPage/bigTestBlock";

export default function MartinPage() {
  return (
    <div className="MartinPageMainContainer flex-center flex-col gap-6 px-6">
      <Link to={"/"} className="text-esc-pink underline mt-5">Back to Main</Link>
      <div>block 1</div>
      <BigTestBlock />
      <div className="flex gap-7.5 w-full">
        <div className="bg-red-900 w-full">block 3.1</div>
        <div className="bg-red-900 w-full">block 3.2</div>
      </div>
      <div>block 4</div>
    </div>
  )
}