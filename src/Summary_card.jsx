//This Summarycard is used to display income expense and balance of the app and it is used to send props to the apps.jsx
function Summarycard({ title, value }) {
    return (
        <div className="summary-card">
            <h3>{title}</h3>
            <p className="summary-value">${value || '0'}</p>
        </div>
    );
}

export default Summarycard;