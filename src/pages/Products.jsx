
import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const Products = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)

    const getProducts = async () => {
        try {
            const response = await axios.get(
                'https://fakestoreapi.com/products'
            )
            setProducts(response.data)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getProducts()
    }, [])

    return (
        <main className="min-h-[calc(100vh-63px)] bg-white px-5 pb-10 pt-6">
            <div className="mx-auto max-w-[1060px]">
                <div className="mb-5 flex items-start justify-between">
                    <div>
                        <h1 className="text-[28px] leading-8 font-bold text-black">
                            Products Page
                        </h1>
                        <p className="mt-1 text-[18px] leading-6 text-black">
                            Welcome to the Products page!
                        </p>
                    </div>

                    <button
                        type="button"
                        className="mt-4 rounded-sm bg-[#686868] px-3 py-1.5 text-[10px] font-bold text-white shadow-sm"
                    >
                        Search documents and filenames for text
                    </button>
                </div>

                {loading ? (
                    <p className="py-10 text-center text-gray-600">Loading products...</p>
                ) : (
                    <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                        {products.map((product) => (
                            <article
                                key={product.id}
                                className="flex min-h-[363px] flex-col rounded-[4px] border border-[#dedede] bg-white px-5 pt-5 pb-5"
                            >
                                <div className="flex h-[218px] items-center justify-center">
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        className="h-[205px] w-full object-contain"
                                    />
                                </div>

                                <h2 className="mt-2 min-h-[48px] text-[20px] leading-[24px] font-bold text-black">
                                    {product.title}
                                </h2>

                                <p className="mt-1 text-[18px] leading-6 text-black">
                                    ${product.price.toFixed(2)}
                                </p>

                                <Link
                                    to={`/productDetails/${product.id}`}
                                    className="mt-3 w-fit rounded-[5px] bg-[#347ff7] px-3 py-2.5 text-[16px] leading-5 font-semibold text-white"
                                >
                                    View Details
                                </Link>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </main>
    )
}

export default Products
