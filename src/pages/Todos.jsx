import { Fragment, useEffect, useState } from "react";
import { v1AxiosInstance } from "../services/axios";
import { AUTH_ENDPOINTS, TODO_ENDPOINTS } from "../constant";
import { useNavigate } from "react-router-dom";

const Todos = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const response = await v1AxiosInstance.get(TODO_ENDPOINTS.GET_ALL);
      const todoResponse = response.data;
      console.log("todoResponse: ", todoResponse.data.todos);
      setTodos(todoResponse.data.todos);
    } catch (error) {
      console.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      const logoutResponse = await v1AxiosInstance.post(AUTH_ENDPOINTS.LOGOUT, {
        refreshToken: localStorage.getItem("refresh_token"),
      });

      if (logoutResponse.data.success) {
        console.log("LocalStorage Clear Process Started");
        localStorage.removeItem("user");
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        console.log("LocalStorage Clear Process Ended");

        navigate("/"); // After Successfull Logout -> Navigate back to Login Page
      }
    } catch (error) {
      console.error("Failed to logout: ", error.message);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  return (
    <Fragment>
      <nav>
        <h1>Todoey</h1>
        <button onClick={handleLogout}>Logout</button>
      </nav>
      <div>
        {todos.length === 0 ? (
          <h1>No Todos Present</h1>
        ) : (
          todos.map((t) => {
            return <p key={t._id}>{t.title}</p>;
          })
        )}
      </div>
    </Fragment>
  );
};

export default Todos;
