import { useDispatch } from "react-redux";
import UserTable from "./UserTable";
import { useEffect } from "react";
import { getAllUsers } from "../../../store/admin/userSlice";

const Users = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllUsers());
  }, [dispatch]);
  return (
    <div>
      <h1 className="font-bold text-xl mb-5">All Users</h1>
      <UserTable />
    </div>
  );
};

export default Users;
