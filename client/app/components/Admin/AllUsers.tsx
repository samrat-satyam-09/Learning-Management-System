"use client";
import React, { FC, useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Box, Button, Modal } from "@mui/material";
import { useTheme } from "next-themes";
import Delete from "@mui/icons-material/Delete";
import {
	useDeleteUserMutation,
	useGetAllUsersQuery,
	useUpdateUserRoleMutation,
} from "../../../redux/features/user/userApi";
import Loader from "../Loader/Loader";
import { format } from "timeago.js";
import Image from "next/image";
import Gmail from "../../../public/assets/gmail.png";
import { styles } from "@/app/styles/style";
import toast from "react-hot-toast";
import WarningIcon from '@mui/icons-material/Warning';

type Props = {
	isTeam?: boolean;
};

const AllCourses: FC<Props> = ({ isTeam }) => {
	const { theme, setTheme } = useTheme();
	const [active, setActive] = useState(false);
	const [email, setEmail] = useState("");
	const [role, setRole] = useState("admin");
	const [open, setOpen] = useState(false);
	const [userId, setUserId] = useState("");
	const [updateUserRole, { error: updateError, isSuccess }] =
		useUpdateUserRoleMutation();
	const { isLoading, data, refetch } = useGetAllUsersQuery(
		{},
		{ refetchOnMountOrArgChange: true }
	);
	const [deleteUser, { isSuccess: deleteSuccess, error: deleteError }] =
		useDeleteUserMutation({});

	useEffect(() => {
		if (updateError) {
			if ("data" in updateError) {
				const errorMessage = updateError as any;
				toast.error(errorMessage.data.message);
			}
		}

		if (isSuccess) {
			refetch();
			toast.success("User role updated successfully");
			setActive(false);
		}
		if (deleteSuccess) {
			refetch();
			toast.success("User deleted successfully!");
			setOpen(false);
		}
		if (deleteError) {
			if ("data" in deleteError) {
				const errorMessage = deleteError as any;
				toast.error(errorMessage.data.message);
			}
		}
	}, [updateError, isSuccess, deleteSuccess, deleteError]);

	const columns = [
		{ field: "id", headerName: "ID", flex: 0.3 },
		{ field: "name", headerName: "Name", flex: 0.5 },
		{ field: "email", headerName: "Email", flex: 0.6 },
		{ field: "role", headerName: "Role", flex: 0.3 },
		{ field: "courses", headerName: "Courses", flex: 0.3 },
		{ field: "created_at", headerName: "Created At", flex: 0.4 },
		{
			field: " ",
			headerName: "Delete",
			flex: 0.2,
			renderCell: (params: any) => {
				return (
					<>
						<Button
							onClick={() => {
								setOpen(!open);
								setUserId(params.row.id);
							}}
							title="Delete"
						>
							<Delete className="dark:text-Gray dark:hover:!text-red-500 duration-500 p-[2px] text-red-500 hover:text-red-600" />
						</Button>
					</>
				);
			},
		},
		{
			field: "  ",
			headerName: "Email",
			flex: 0.2,
			renderCell: (params: any) => {
				return (
					<>
						<a
							href={`mailto:${params.row.email}`}
							title="Send user data to mail"
						>
							<Button className="flex items-center justify-center">
								<Image
									priority
									src={Gmail}
									alt="email"
									className="w-4 h-auto"
								/>
							</Button>
						</a>
					</>
				);
			},
		},
	];

	const rows: any = [];

	if (isTeam) {
		const newData =
			data && data.users.filter((item: any) => item.role === "admin");

		newData &&
			newData.forEach((item: any) => {
				rows.push({
					id: item._id,
					name: item.name,
					email: item.email,
					role: item.role,
					courses: item.courses.length,
					created_at: format(item.createdAt),
				});
			});
	} else {
		data &&
			data.users.forEach((item: any) => {
				rows.push({
					id: item._id,
					name: item.name,
					email: item.email,
					role: item.role,
					courses: item.courses.length,
					created_at: format(item.createdAt),
				});
			});
	}

	const handleSubmit = async () => {
		await updateUserRole({ email, role });
	};

	const handleDelete = async () => {
		const id = userId;
		await deleteUser(id);
	};

	return (
		<div className="mt-[97px]">
			{isLoading ? (
				<Loader />
			) : (
				<Box m="0 0 0 15px">
					{isTeam && (
						<div className="flex justify-end w-full">
							<div
								onClick={() => setActive(!active)}
								className={`${styles.Button} !w-[200px] !font-normal dark:bg-green bg-Pink`}
							>
								Add New Member
							</div>
						</div>
					)}
					<Box
						m="40px 0 0 0"
						height="82vh"
						sx={{
							"& .MuiDataGrid-root": {
								border: "none",
								outline: "none",
							},
							"& .css-pqjvzy-MuiSvgIcon-root-MuiSelect-icon": {
								color: theme === "dark" ? "#008000" : "#FF0000",
							},
							"& .MuiDataGrid-sortIcon": {
								color:
									theme === "dark"
										? "#008000 !important"
										: "#FF0000 !important",
							},
							"& .MuiDataGrid-row": {
								color: theme === "dark" ? "#fff" : "#000",
								borderBottom:
									theme === "dark"
										? "1px solid #ffffff30!important"
										: "1px solid #ccc!important",
							},
							"& .MuiTablePagination-root": {
								color: theme === "dark" ? "#008000" : "#FF0000",
							},
							"& .css-1gpuzre-MuiSvgIcon-root-MuiSelect-icon": {
								color: theme === "dark" ? "#008000" : "#FF0000",
							},
							"& .MuiDataGrid-cell": {
								borderBottom: "none",
							},
							"& .name-column--cell": {
								color: theme === "dark" ? "#FF0000" : "#FF0000",
							},
							"& .MuiDataGrid-columnHeaders": {
								color: theme === "dark" ? "#008000" : "#fc3c44",
							},
							"& .css-1gqmilo-MuiDataGrid-columnHeaderTitle": {
								fontWeight: "bold",
							},
							"& .MuiDataGrid-virtualScroller": {
								backgroundColor: theme === "dark" ? "#1F2A40" : "#F2F0F0",
							},
							"& .MuiDataGrid-footerContainer": {
								color: theme === "dark" ? "#fff" : "#000",
								borderTop: "none",
								backgroundColor: theme === "dark" ? "#1F2A38" : "#cccccc",
							},
							"& .MuiDataGrid-columnHeader": {
								backgroundColor: theme === "dark" ? "#0A111E" : "#E2E8F5",
							},
							"& .MuiIconButton-root": {
								color: theme === "dark" ? "#fff !important" : "#000 !important",
							},
							"& .MuiDataGrid-columnSeparator": {
								color: theme === "dark" ? `#ccc!important` : `#000!important`,
							},
							"& .MuiTablePagination-actions": {
								color: theme === "dark" ? "#fff !important" : "#000 !important",
								opacity: 0.6,
							},
							"& .MuiCheckbox-root": {
								color:
									theme === "dark" ? `#008000 !important` : `#fc3c44!important`,
							},
							"& .MuiDataGrid-toolbarContainer .MuiButton-text": {
								color: `#fc3c44 !important`,
							},
						}}
					>
						<DataGrid checkboxSelection rows={rows} columns={columns} />
					</Box>
					{active && (
						<Modal
							open={active}
							onClose={() => setActive(!active)}
							aria-labelledby="modal-modal-title"
							aria-describedby="modal-modal-description"
						>
							<Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[450px] bg-white dark:bg-slate-900 rounded-[8px] shadow p-4 outline-none">
								<h1 className={`${styles.title}`}>Add New Member</h1>
								<div className="mt-4">
									<input
										type="email"
										value={email}
										onChange={(e) => setEmail(e.target.value)}
										placeholder="Enter email..."
										className={`${styles.Input}`}
									/>
									<select
										name=""
										id=""
										title="Choose role"
										className={`${styles.Input} !mt-6`}
										onChange={(e: any) => setRole(e.target.value)}
									>
										<option value="admin">Admin</option>
										<option value="user">User</option>
									</select>
									<br />
									<div
										className={`${styles.Button} my-6 !h-[30px] !w-1/3`}
										onClick={handleSubmit}
									>
										Submit
									</div>
								</div>
							</Box>
						</Modal>
					)}

					{open && (
						<Modal
							open={open}
							onClose={() => setOpen(!open)}
							aria-labelledby="modal-modal-title"
							aria-describedby="modal-modal-description"
						>
							<Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[450px] bg-white dark:bg-slate-900 rounded-[8px] shadow p-4 outline-none">
							<div className="flex justify-center">
							<WarningIcon className="!h-auto !w-12 text-yellow"/>
							</div>
								<h1 className={`${styles.title}`}>
									Are you sure you want to delete this user?
								</h1>
								<div className="flex w-full items-center justify-between mb-6 mt-4">
									<div
										className={`${styles.Button} !w-[120px] h-[30px] bg-dark dark:bg-primaryDark/75 !font-normal`}
										onClick={() => setOpen(!open)}
									>
										Cancel
									</div>
									<div
										className={`${styles.Button} !w-[120px] h-[30px] bg-[#d63f3f] !font-normal`}
										onClick={handleDelete}
									>
										Delete
									</div>
								</div>
							</Box>
						</Modal>
					)}
				</Box>
				// </Box>
			)}
		</div>
	);
};

export default AllCourses;
