import Link from "next/link";

export default function NotFound () {
    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <p className="text-2xl font-semibold">Opps! Product is not found.</p>
            <button className="mt-3 px-4 py-2 bg-red-600 text-white rounded-md">
                <Link href={'/'}>Go to Home</Link>
            </button>
        </div>
    )
}