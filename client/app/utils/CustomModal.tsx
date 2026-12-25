import React, { FC } from "react";
import { Modal, Box } from "@mui/material";

type Props = {
	open: boolean;
	setOpen: (open: boolean) => void;
	activeItem: any;
	component: any;
	setRoute?: (route: string) => void;
};

const CustomModal: FC<Props> = ({
	open,
	setOpen,
	setRoute,
	component: Component,
}) => {
	return (
		<Modal
			open={open}
			onClose={() => setOpen(false)}
			aria-labelledby="modal-modal-title"
			aria-describedby="modal-modal-description"
		>
			<Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 max-400px:w-[350px]  max-500px:w-[400px] w-[600px] bg-white dark:bg-slate-900 rounded-md shadow p-4 outline-none Box-Shadow">
				<Component setOpen={setOpen} setRoute={setRoute} />
			</Box>
		</Modal>
	);
};

export default CustomModal;
