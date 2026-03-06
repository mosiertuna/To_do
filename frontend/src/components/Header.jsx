import React from "react";

export const Header = () => {
    return (
        <div className="space-y-2 text-center">
            <h1 className="text-4xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text">
                To Do List
            </h1>
            <p className="text-blue-600">
                A simple and efficient task management app to boost your productivity.
            </p>
        </div>
    );
};

export default Header;