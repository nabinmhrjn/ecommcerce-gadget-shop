import Container from "./layout/Container";
import { Button } from "./ui/button";

const HeroBanner = () => {
    return (
        <section
            className="relative w-full h-[40vh] md:h-[50vh] lg:h-[58vh] bg-center bg-cover"
            style={{ backgroundImage: "url('/banner.jpg')" }}
        >
            <Container>
                <div className="w-full h-[40vh] md:h-[50vh] lg:h-[58vh] flex flex-col items-start justify-center z-20 space-y-3 md:space-y-4 lg:space-y-6">
                    <div className="">
                        <h1 className="text-lg md:text-2xl lg:text-3xl tracking-light font-light">The Feature of health</h1>
                        <h1 className="text-3xl md:text-5xl lg:text-6xl tracking-light font-bold text-slate-900"><span className="text-purple-900">Shopping</span> with style</h1>
                    </div>
                    <p className="text-sm md:text-base text-slate-700">Shop the latest collections at unbeatable prices</p>
                    <Button className="text-sm md:text-base">Shop Now</Button>
                </div>
            </Container>
        </section>
    );
};

export default HeroBanner;
