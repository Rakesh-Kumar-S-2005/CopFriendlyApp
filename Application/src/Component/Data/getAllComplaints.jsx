import axios from "axios";

const API_URL = "http://localhost:8080/complaints";

// Fetch all complaints (returns an array)
export const getAllComplaints = async (status) => {
  try {
    const response = await axios.get(API_URL+"/user/"+status);
    return response.data; // this will be an array
  } catch (error) {
    console.error("Error fetching complaints:", error);
    return [];
  }
};
