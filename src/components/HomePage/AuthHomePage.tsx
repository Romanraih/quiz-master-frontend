import axios from "axios";
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import UserInformation from "../../UserInformation";
import "../../css/userInformation.css"


export interface IAuthUserList {
  _id: string;
  name: string;
  email: string;
  role: string;
  __v: number;
}

function AuthHomePage() {
  const [users, setUsers] = useState<IAuthUserList[]>([]);
  const [loading, setLoading] = useState(true);
  const [redirect, setRedirect] = useState(false);

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    if(!accessToken) {
      setLoading(false);
      setRedirect(true);
      return
    }

    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:3000/users/list", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        const userList: IAuthUserList[] = response.data?.users || [];
        setUsers(userList);
      } catch (error: any) {
        console.log("error => ", error);
        const errors = error?.response?.data?.message || "An error occurred";
        alert(errors);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (redirect) {
      return <Navigate to="/Home" replace />;
      }
  return (
    <div className="container">
       
      {loading ? (
        <p>Loading users...</p>
      ) : users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        users.map((user) => (
          <UserInformation
            key={user._id}
            id={user._id}
            name={user.name}
            email={user.email}
          />
        ))
      )}
    </div>
  );
}

export default AuthHomePage;
