import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../component/Navbar";
import CarModel from "../component/CarModel";

const Home = () => {
    return (
        <div className=" text-white ">
            <Navbar />

            <section className="w-full h-full">
                <CarModel />
            </section>
        </div>
    );
};

export default Home;
