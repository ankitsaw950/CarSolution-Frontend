import React, { useEffect,useState } from 'react';
import SalesmanCard from "../../component/SalesmanCard";
import { getAllSalespersons } from '../../services/adminService';


const SalesmanList = () => {



  const [salesmen, setSalesmen] = useState([]);

  useEffect(()=>{
    const fetchSalespersons = async () => {
      try {
        const response = await getAllSalespersons();
        console.log("Salespersons data:", response.data.salespersons);
        setSalesmen(response.data.salespersons);
      } catch (error) {
        console.error("Error fetching salespersons:", error);
      }
    };

    fetchSalespersons();
  },[])

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Sales Team</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {salesmen.map(salesman => (
          <SalesmanCard key={salesman._id} salesman={salesman} />
        ))}
      </div>
    </div>
  );
};

export default SalesmanList;