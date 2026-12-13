export default function Select({

    label,

    options = [],

    ...props

}) {

    return (

        <div className="space-y-2">

            {label && (

                <label className="font-medium">

                    {label}

                </label>

            )}

            <select

                {...props}

                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#10b981]"

            >

                {options.map((item) => (

                    <option

                        key={item.value}

                        value={item.value}

                    >

                        {item.label}

                    </option>

                ))}

            </select>

        </div>

    );

}