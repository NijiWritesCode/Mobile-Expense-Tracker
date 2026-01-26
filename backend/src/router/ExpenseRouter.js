import express from 'express'
import { addExpense, getExpenses, getExpense, updateExpense, deleteExpense } from '../controller/ExpenseController.js';

const router = express.Router();

router.get('/', getExpenses);

router.get('/:id', getExpense);

router.post('/', addExpense);

router.put('/:id', updateExpense);

router.delete('/:id', deleteExpense);

export default router