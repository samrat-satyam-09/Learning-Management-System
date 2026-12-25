import {
	useEditLayoutMutation,
	useGetHeroDataQuery,
} from "../../../../redux/features/layout/layoutApi";
import React, { useEffect, useState } from "react";
import Loader from "../../Loader/Loader";
import { styles } from "../../../styles/style";
import { toast } from "react-hot-toast";
import Delete from "@mui/icons-material/Delete";
import AddCircle from "@mui/icons-material/AddCircle";

type Props = {};

const EditCategories = (props: Props) => {
	const { data, isLoading, refetch } = useGetHeroDataQuery("Categories", {
		refetchOnMountOrArgChange: true,
	});
	const [editLayout, { isSuccess: layoutSuccess, error }] =
		useEditLayoutMutation();
	const [categories, setCategories] = useState<any>([]);

	useEffect(() => {
		if (data) {
			setCategories(data.layout.categories);
		}
		if (layoutSuccess) {
			refetch();
			toast.success("Categories updated successfully");
		}

		if (error) {
			if ("data" in error) {
				const errorData = error as any;
				toast.error(errorData?.data?.message);
			}
		}
	}, [data, layoutSuccess, error, refetch]);

	const handleCategoriesAdd = (id: any, value: string) => {
		setCategories((prevCategory: any) =>
			prevCategory.map((i: any) => (i._id === id ? { ...i, title: value } : i))
		);
	};

	const newCategoriesHandler = () => {
		if (categories[categories.length - 1].title === "") {
			toast.error("Category title cannot be empty");
		} else {
			setCategories((prevCategory: any) => [
            ...prevCategory,
            { _id: Date.now().toString(), title: "" },
         ]);
		}
	};

	const areCategoriesUnchanged = (
		originalCategories: any[],
		newCategories: any[]
	) => {
		return JSON.stringify(originalCategories) === JSON.stringify(newCategories);
	};

	const isAnyCategoryTitleEmpty = (categories: any[]) => {
		return categories.some((q) => q.title === "");
	};

	const editCategoriesHandler = async () => {
		if (
			!areCategoriesUnchanged(data.layout.categories, categories) &&
			!isAnyCategoryTitleEmpty(categories)
		) {
			await editLayout({
				type: "Categories",
				categories,
			});
		}
	};

	return (
		<>
			{isLoading ? (
				<Loader />
			) : (
				<div className="mt-[120px] text-center">
					<h1 className={`${styles.title}`}>All Categories</h1>
					{categories &&
						categories.map((item: any, index: number) => {
							return (
								<div className="p-3" key={index}>
									<div className="flex items-center w-full justify-center">
										<input
											className={`${styles.Input} !w-[unset] !border-none !text-[20px]`}
											value={item.title}
											onChange={(e) =>
												handleCategoriesAdd(item._id, e.target.value)
											}
											placeholder="Enter category title..."
										/>
										<Delete
											className="dark:text-white text-dark duration-300 hover:text-red-600 dark:hover:text-red-600 !text-[18px] cursor-pointer"
											onClick={() => {
												setCategories((prevCategory: any) =>
													prevCategory.filter((i: any) => i._id !== item._id)
												);
											}}
										/>
									</div>
								</div>
							);
						})}
					<br />
					<br />
					<div className="w-full flex justify-center">
						<AddCircle
							className="dark:text-white hover:fill-Pink dark:hover:fill-green text-dark text-[25px] cursor-pointer"
							onClick={newCategoriesHandler}
						/>
					</div>
					<div
						className={`${
							styles.Button
						} !w-[100px] !min-h-[40px] !h-[40px] dark:text-light text-dark dark:opacity-60 bg-pureGray dark:bg-slate-800/75 
             ${
								areCategoriesUnchanged(data.layout.categories, categories) ||
								isAnyCategoryTitleEmpty(categories)
									? "!cursor-not-allowed"
									: "!cursor-pointer !bg-Pink dark:!bg-green"
							}
             !rounded fixed bottom-12 right-12`}
						onClick={
							areCategoriesUnchanged(data.layout.categories, categories) ||
							isAnyCategoryTitleEmpty(categories)
								? () => null
								: editCategoriesHandler
						}
					>
						Save
					</div>
				</div>
			)}
		</>
	);
};

export default EditCategories;
