export default function Input({

    label,

    ...props

}) {

    return (

        <div className="space-y-2">

            {label && (

                <label className="font-medium">

                    {label}

                </label>

            )}

            <input

                {...props}

                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#10b981] focus:outline-none"

            />

        </div>

    );

}