import Container from "./layout/Container"
import { Button } from "./ui/button"

const MarketingBanner = function () {
    return (
        <Container>
            <section className="py-4 md:py-6 lg:py-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 gap-4 md:gap-6 lg:gap-8">
                <div className="w-full min-h-[300px] md:min-h-[350px] lg:row-span-2 p-6 md:p-8 bg-cover bg-center rounded-lg" style={{ backgroundImage: "url('/iphone11.jpg')" }}>
                    <p className="uppercase text-xs text-primary">Super Discount</p>
                    <p className="text-xl md:text-2xl font-semibold mt-1">Apple Iphone 11</p>
                    <p className="text-sm text-slate-600 mt-1">Don't miss the last opportunity</p>
                    <Button className="mt-4">Shop Now</Button>
                </div>
                <div className="w-full min-h-[250px] md:min-h-[300px] p-6 md:p-8 flex flex-col gap-12 md:gap-[85px] justify-between bg-cover bg-center rounded-lg" style={{ backgroundImage: "url('/opneplus.jpg')" }}>
                    <div>
                        <p className="uppercase text-xs text-primary">Super Discount</p>
                        <p className="text-xl md:text-2xl font-semibold mt-1">OnePlus Pro</p>
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 mt-1">Weekend Discount</p>
                        <div className="text-sm text-slate-600 mt-1 flex items-center justify-start">
                            <span className="text-red-500 text-xl md:text-2xl">$859.00</span>
                            <span className="text-slate-600 text-sm md:text-md ml-2">$959.00</span>
                        </div>
                    </div>
                </div>
                <div className="w-full min-h-[250px] md:min-h-[300px] p-6 md:p-8 flex flex-col gap-12 md:gap-[85px] justify-between bg-cover bg-center rounded-lg" style={{ backgroundImage: "url('/echodot.jpg')" }}>
                    <div>
                        <p className="uppercase text-xs text-primary">Super Discount</p>
                        <p className="text-xl md:text-2xl font-semibold mt-1">Echo Dot</p>
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 mt-1">Weekend Discount</p>
                        <div className="text-sm text-slate-600 mt-1 flex items-center justify-start">
                            <span className="text-red-500 text-xl md:text-2xl">$49.00</span>
                            <span className="text-slate-600 text-sm md:text-md ml-2">$79.00</span>
                        </div>
                    </div>
                </div>
                <div className="w-full min-h-[250px] md:min-h-[300px] p-6 md:p-8 md:col-span-2 flex flex-col items-start justify-center bg-cover bg-center rounded-lg" style={{ backgroundImage: "url('/headphone.jpg')" }}>
                    <p className="text-primary uppercase text-xs">Weekend Discount</p>
                    <p className="text-xl md:text-2xl font-semibold mt-1">Momentum 3 Headphone</p>
                    <p className="text-sm md:text-base mt-1">Don't miss the last opportunity</p>
                    <Button className="mt-4">Shop Now</Button>
                </div>
            </section>
        </Container>
    )
}

export default MarketingBanner