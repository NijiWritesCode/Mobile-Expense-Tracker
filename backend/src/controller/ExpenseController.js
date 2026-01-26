import { expenseModel } from "../model/ExpenseModel.js";

export const getExpenses = async (req, res) => {
	try {
		const expense = await expenseModel.find().sort({ updatedAt: -1 });
		res.json({ expense });
	} catch (error) {
		res.json({ Error: error });
	}
};

export const getExpense = async (req, res) => {
	try {
		const id = req.params.id;
		const expense = await expenseModel.findById(id);
		res.json({ expense });
	} catch (error) {
		res.json({ Error: error });
	}
};

export const addExpense = async (req, res) => {
	try {
		const { amount, type, category, desc } = req.body;
		const newExpense = new expenseModel({ amount, type, category, desc });
		const savedExpense = await newExpense.save();

		res.json({ savedExpense });
	} catch (error) {
		res.json({ Error: error });
	}
};

export const updateExpense = async (req, res) => {
	try {
		const { amount, type, category, desc } = req.body;
		const updatedExpense = await expenseModel.findByIdAndUpdate(
			req.params.id,
			{ amount, type, category, desc },
			{ new: true }
		);
		res.json(updatedExpense);
	} catch (error) {
		res.json({ Error: error });
	}
};

export const deleteExpense = async (req, res) => {
	try {
		const deletedExpense = await expenseModel.findByIdAndDelete(req.params.id);
		res.json({ message: "Deleted Successfully", deletedExpense });
	} catch (error) {
        res.json({"Error" : error});
    }
};
