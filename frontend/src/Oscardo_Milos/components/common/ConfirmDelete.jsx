import Modal from "./Modal";
import Button from "./Button";

export default function ConfirmDelete({

    open,

    onClose,

    onConfirm,

    title = "Hapus Data",

    message = "Apakah Anda yakin ingin menghapus data ini?",

}) {

    return (

        <Modal
            open={open}
            title={title}
            onClose={onClose}
        >

            <p className="text-slate-600">

                {message}

            </p>

            <div className="flex justify-end gap-3 mt-6">

                <Button
                    color="gray"
                    onClick={onClose}
                >
                    Batal
                </Button>

                <Button
                    color="red"
                    onClick={onConfirm}
                >
                    Hapus
                </Button>

            </div>

        </Modal>

    );

}