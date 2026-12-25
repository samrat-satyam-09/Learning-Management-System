import { Request } from "express";
import { IUsers } from "../models/user.model";

declare global {
	namespace Express {
		interface Request {
			user: IUsers;
		}
	}
}
