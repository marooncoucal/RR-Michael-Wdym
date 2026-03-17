import { Link } from "react-router";
import Footer from "../components/organisms/footer";
import TopMenu from "../components/organisms/top-menu";

export default function MainPage(){
    return(
        <>
            <TopMenu />
            <div className="py-40 font-lato flex-center flex-col gap-8">

                <Link to={"/martinPage"} className="text-esc-pink underline mt-5">Asari Martin</Link>
                <Link to={"/egorKostenko"} className="text-esc-pink underline mt-5">Egor Kostenko</Link>

                <div className="font-lato font-light">lato reg</div>
                <div className="font-lato">lato reg</div>
                <div className="font-lato font-medium">lato medium</div>


                <div className="h3-ar">h3-ar - YFF RARE Giga 22 px medium 500 line-height 24px</div>
                <div className="h1-ar">h1-ar - YFF RARE Ecto 75 px bold 600 line-height 77px</div>

                <div>.</div>

                <div className="text-bold-ar">text-bold-ar - Lato 26 px extrabold 800 line-height 30px </div>
                <div className="text-main-ar">text-main-ar- Lato 18 px bold 700 line-height 150% </div>
                <div className="text-quote-ar">text-quote-ar - Lato 24px medium 500 itallic line-height 30px </div>
            </div>
            <Footer />
        </>
    )
}