import Button from "./Button";

export default function DataTable({
    columns = [],
    data = [],
    loading = false,
    actions = [],
}) {

    if (loading) {
        return (
            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
                Loading...
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">

            <table className="w-full">

                <thead className="bg-slate-100">

                    <tr>

                        {columns.map((column) => (

                            <th
                                key={column.key}
                                className="px-4 py-3 text-left font-semibold text-slate-700"
                            >
                                {column.label}
                            </th>

                        ))}

                        {actions.length > 0 && (
                            <th className="px-4 py-3 text-center">
                                Aksi
                            </th>
                        )}

                    </tr>

                </thead>

                <tbody>

                    {data.length === 0 ? (

                        <tr>

                            <td
                                colSpan={columns.length + (actions.length ? 1 : 0)}
                                className="text-center py-8 text-slate-500"
                            >
                                Tidak ada data.
                            </td>

                        </tr>

                    ) : (

                        data.map((row) => (

                            <tr
                                key={row.id}
                                className="border-t hover:bg-slate-50"
                            >

                                {columns.map((column) => (

                                    <td
                                        key={column.key}
                                        className="px-4 py-3"
                                    >

                                        {column.render
                                            ? column.render(row)
                                            : row[column.key]}

                                    </td>

                                ))}

                                {actions.length > 0 && (

                                    <td className="px-4 py-3">

                                        <div className="flex justify-center gap-2 flex-wrap">

                                            {actions.map((action, index) => (

                                                <Button
                                                    key={index}
                                                    color={action.color || "green"}
                                                    onClick={() => action.onClick(row)}
                                                >
                                                    {action.label}
                                                </Button>

                                            ))}

                                        </div>

                                    </td>

                                )}

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>
    );
}