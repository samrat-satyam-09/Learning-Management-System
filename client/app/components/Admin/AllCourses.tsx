"use client";
import React, { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Box, Button, Modal } from "@mui/material";
import { useTheme } from "next-themes";
import Delete from "@mui/icons-material/Delete";
import { FaEdit } from "react-icons/fa";
import {
	useGetAllCoursesQuery,
	useDeleteCourseMutation,
} from "../../../redux/features/courses/coursesApi";
import Loader from "../Loader/Loader";
import { format } from "timeago.js";
import { styles } from "../../styles/style";
import WarningIcon from "@mui/icons-material/Warning";
import toast from "react-hot-toast";
import Link from "next/link";

type Props = {};

const AllCourses = (props: Props) => {
	const { theme, setTheme } = useTheme();
	const [open, setOpen] = useState(false);
	const [courseId, setCourseId] = useState("");

	const [deleteCourse, { isSuccess, error }] = useDeleteCourseMutation({});
	const { isLoading, data, refetch } = useGetAllCoursesQuery(
		{},
		{ refetchOnMountOrArgChange: true }
	);

	const columns = [
		{ field: "id", headerName: "ID", flex: 0.3 },
		{ field: "title", headerName: "Course Title", flex: 1 },
		{ field: "ratings", headerName: "Ratings", flex: 0.3 },
		{ field: "purchased", headerName: "Purchased", flex: 0.3 },
		{ field: "created_at", headerName: "Created At", flex: 0.5 },
		{
			field: " ",
			headerName: "Edit",
			flex: 0.2,
			renderCell: (params: any) => {
				return (
					<>
						<Link href={`/admin/edit-course/${params.row.id}`}>
							<Button
								className="flex items-center justify-center"
								title="Edit existing data"
							>
								<FaEdit className="dark:text-Gray/75 text-[16px] text-pureGray" />
							</Button>
						</Link>
					</>
				);
			},
		},

		{
			field: "  ",
			headerName: "Delete",
			flex: 0.2,
			renderCell: (params: any) => {
				return (
					<>
						<Button
							onClick={() => {
								setOpen(!open);
								setCourseId(params.row.id);
							}}
							title="Delete"
						>
							<Delete className="dark:text-Gray dark:hover:!text-red-500 duration-500 p-[2px] text-red-500 hover:text-red-600" />
						</Button>
					</>
				);
			},
		},
	];
	const rows: any = [];
	{
		data &&
			data.courses.forEach((item: any) => {
				rows.push({
					id: item._id,
					title: item.name,
					ratings: item.ratings,
					purchased: item.purchased,
					created_at: format(item.createdAt),
				});
			});
	}

	useEffect(() => {
		if (isSuccess) {
			setOpen(false);
			refetch();
			toast.success("Course Deleted Successfully");
		}
		if (error) {
			if ("data" in error) {
				const errorMessage = error as any;
				toast.error(errorMessage.data.message);
			}
		}
	}, [isSuccess, error, refetch]);

	const handleDelete = async () => {
		const id = courseId;
		await deleteCourse(id);
	};

	return (
		<div className="mt-[97px]">
			{isLoading ? (
				<Loader />
			) : (
				<Box m="0 0 0 15px">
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
					{open && (
						<Modal
							open={open}
							onClose={() => setOpen(!open)}
							aria-labelledby="modal-modal-title"
							aria-describedby="modal-modal-description"
						>
							<Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[450px] bg-white dark:bg-slate-900 rounded-[8px] shadow p-4 outline-none">
								<div className="flex justify-center">
									<WarningIcon className="!h-auto !w-12 text-yellow" />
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
			)}
		</div>
	);
};

export default AllCourses;
