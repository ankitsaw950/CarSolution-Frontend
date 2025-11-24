import React from "react";
import AppRouter from "./routes/AppRouter";
import { ToastContainer } from "react-toastify";
import { useLoadingWithRefresh } from "./hooks/useLoadingWithRefresh";

const App = () => {
    const { loading } = useLoadingWithRefresh();
    if (loading) {
        return <div>Loading...</div>; // or a spinner
    }
    return (
        <div className="App ">
            <AppRouter />
            <ToastContainer
                position="top-right"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
            />
        </div>
    );
};

export default App;
