import { MdSearch } from "react-icons/md";

export default function SearchBar({
    value,
    onChange,
    placeholder = "Cari..."
}) {

    return (

        <div className="relative">

            <MdSearch
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl"
            />

            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#10b981]"
            />

        </div>

    );

}