import mongoose from "mongoose";

const expenseSchema = mongoose.Schema(
	{
		amount: {
			type: Number,
			required: true,
		},
		type: {
			type: String,
			required: true,
		},
		category: {
			type: String,
			required: true,
		},
		desc: {
			type: String,
			required: true,
		},
	},
	{ timestamps: true }
);

export const expenseModel = mongoose.model("Expense", expenseSchema);