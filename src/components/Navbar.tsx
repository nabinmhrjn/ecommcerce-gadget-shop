import { ShoppingCart, User } from "lucide-react"
import { Input } from "./ui/input"
import Container from "./layout/Container"


const Navbar = function () {
    return (
        <div>
            <Container>

                <div className="w-full py-3 flex justify-between items-center">

                    <div className="flex items-center gap-4 md:gap-8">

                        <h3 className="text-xl md:text-2xl font-bold"> <span className="text-purple-900">GADGET</span> SHOP</h3>

                        <nav className="hidden md:flex gap-4 lg:gap-8 text-sm text-slate-600 hover:text-slate-900 cursor-pointer">
                            <span>Shop</span>
                            <span>Categories</span>
                            <span>New Arrivals</span>
                            <span>Sale</span>
                        </nav>
                    </div>



                    <div className="flex items-center gap-3 md:gap-8">
                        <div className="hidden md:block w-48 lg:w-72">
                            <Input placeholder="Search Products" className="shadow-none border" />

                        </div>
                        <div className="flex gap-3 md:gap-2 items-center">
                            <ShoppingCart size={20} className="cursor-pointer hover:text-purple-900 transition-colors" />
                            <User size={20} className="cursor-pointer hover:text-purple-900 transition-colors" />
                        </div>
                    </div>

                </div>
            </Container>
        </div>
    )
}

export default Navbar