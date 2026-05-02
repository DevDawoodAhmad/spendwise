import { useState } from 'react';

function TransactionForm({ onAddTransaction }) {
    //variables for changing amount and description
    const [description, setdescription] = useState('');
    const [amount, setamount] = useState('');
    const [category, setcategory] = useState('');
    const [time, settime] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent the page from refreshing

        // Pull current time from the system
        const currentSystemTime = new Date().toLocaleString();

        const newTransaction = {
            id: Date.now(),
            description,
            amount,
            category,
            time: currentSystemTime
        };

        // Log the data so you can see it working!
        console.log("Transaction Submitted:", newTransaction);

        // Call the function passed from App.jsx
        if (onAddTransaction) {
            onAddTransaction(newTransaction);
        }

        // Set the time state to show it in the UI preview
        settime(currentSystemTime);

        // Reset form fields
        setdescription('');
        setamount('');
        setcategory('');
    };

    return (

        //The html structure of transacation component 
        <div className="transaction-form-card">
            <h2>Add New Transaction</h2>
            <form className="transaction-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Description</label>
                    <input type="text"
                        value={description}
                        onChange={(e) => setdescription(e.target.value)}
                        placeholder="e.g., Groceries, Rent">
                    </input>
                </div>

                <div className="form-group">
                    <label>Amount</label>
                    <div className="amount-input-wrapper">
                        <span className="currency-symbol">$</span>
                        <input type="number"
                            value={amount}
                            onChange={(e) => setamount(e.target.value)}
                            placeholder="0.00"></input>
                    </div>
                </div>
                <div className="form-group">
                    <label>Category</label>
                    <select
                        value={category}
                        onChange={(e) => setcategory(e.target.value)}
                    >
                        <option value="" disabled>Select a category</option>
                        {["Bills", "Rent", "Groceries", "Entertainment", "Other"].map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                <button type="submit" className="submit-btn">Add Transaction</button>
            </form>

            {(description || amount) && (
                <div className="input-preview">
                    <h4>Current Input Preview</h4>
                    <div className="preview-row">
                        <span className="preview-label">Description:</span>
                        <span className="preview-value">{description || '-'}</span>
                    </div>
                    <div className="preview-row">
                        <span className="preview-label">Amount:</span>
                        <span className="preview-value">${amount || '0'}</span>
                    </div>
                    <div className="preview-row">
                        <span className="preview-label">Category:</span>
                        <span className="preview-value">{category || '-'}</span>
                    </div>
                    {time && (
                        <div className="preview-row">
                            <span className="preview-label">Time Added:</span>
                            <span className="preview-value">{time}</span>
                        </div>
                    )}
                </div>
            )}
        </div>
    )

}

export default TransactionForm;
