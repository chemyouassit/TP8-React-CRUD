import axios from "axios";

const CustomerService = axios.create({
  baseURL: "http://localhost:8084/api/rest/customer",
});

export default CustomerService;
