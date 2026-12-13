export default function Button({

    children,

    onClick,

    type = "button",

    color = "green",

    className = "",

}) {

    const colors = {

        green:
            "bg-[#10b981] hover:bg-emerald-600 text-white",

        blue:
            "bg-blue-500 hover:bg-blue-600 text-white",

        red:
            "bg-red-500 hover:bg-red-600 text-white",

        gray:
            "bg-slate-200 hover:bg-slate-300 text-slate-700",

    };

    return (

        <button

            type={type}

            onClick={onClick}

            className={`px-4 py-2 rounded-lg transition font-medium shadow-sm ${colors[color]} ${className}`}

        >

            {children}

        </button>

    );

}