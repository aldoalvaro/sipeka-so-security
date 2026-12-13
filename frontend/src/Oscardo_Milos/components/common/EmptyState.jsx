export default function EmptyState({

    title = "Belum ada data",

    description = "",

}) {

    return (

        <div className="bg-white rounded-xl shadow-sm p-12 text-center">

            <h2 className="text-xl font-semibold">

                {title}

            </h2>

            <p className="text-slate-500 mt-2">

                {description}

            </p>

        </div>

    );

}