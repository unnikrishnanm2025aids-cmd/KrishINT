import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav className="h-[63px] flex items-center gap-6 px-4 bg-[#347ff7] text-white text-[16px] font-semibold">
            <Link className="hover:text-white/85" to="/">Home</Link>
            <Link className="hover:text-white/85" to="/about">About</Link>
            <Link className="hover:text-white/85" to="/service">Service</Link>
            <Link className="hover:text-white/85" to="/contact">Contact</Link>
            <Link className="hover:text-white/85" to="/products">Products</Link>
            <Link className="hover:text-white/85" to="/productDetails/1">Product Details</Link>
        </nav>
    )
}

export default Navbar