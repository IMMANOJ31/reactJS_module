 import ReactDom from "react-dom/client";

const styles = {
    backgroundColor: 'lightblue'
}
const App = () => {
    return (
        <div>
            <div className="secondDiv" style={styles}>
                <div className="innerDiv">
                    <a href="">Click here</a>
                    <p>This is a paragraph inside innerDiv.</p>
                </div>
            </div>
        </div>
    );
}

const root = ReactDom.createRoot(document.getElementById("root"));
root.render(<App />);