import React, { useEffect, useState } from "react";

import UsersList from "../components/UsersList.jsx";
import ErrorModal from "../../shared/components/UIElements/ErrorModal.jsx";
import LoadingSpinner from "../../shared/components/UIElements/LoadingSpinner.jsx";
import { useHttpClient } from "../../shared/hooks/http-hook.js";

const Users = () => {
  // const USERS = [
  //   {
  //     id: "u1",
  //     name: "Maaz Shaikh",
  //     image: "https://i.ibb.co/p6mmQg1M/Formal-infront-dias.jpg",
  //     places: 3,
  //   },
  //   {
  //     id: "u2",
  //     name: "Max Schwaz",
  //     image:
  //       "https://images.pexels.com/photos/839011/pexels-photo-839011.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
  //     places: 2,
  //   },
  //   {
  //     id: "u3",
  //     name: "Patrick",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY20tT_B44jyp2dDnHUEqWjYcWen11HDassA&s",
  //     places: 5,
  //   },
  //   {
  //     id: "u4",
  //     name: "Steve",
  //     // image: "https://wallpapers.com/images/featured/minecraft-steve-ddmaz5uwtulpk3cv.jpg",
  //     // image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOnuDi4MRpsTfylrmYo11JUxuf0lSivzKfTxWn6TA3LkLlEuozyQKyuZxkukW9v2PjGik&usqp=CAU",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvkbhbqRdDTakSl_fo8-RT5Vuqh0gzjXAXTc_riwP4gNTycEz56nUVc80Rnm1uDv_ihgE&usqp=CAU",
  //     // image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDqViwsrLYdQqUpbLc3hdLz_W5LOt34E6dGIlSw3Kesq0vtjz8BPaoNeuSrIvM1kkh9Qg&usqp=CAU",
  //     places: 1,
  //   },
  // ];

  const { isLoading, error, sendRequest, clearError } = useHttpClient();
  const [loadedUsers, setLoadedUsers] = useState();

  useEffect(() => {
    // request -> getAllUsers() - users.controller.js
    const fetchUsers = async () => {
      try {
        const responseData = await sendRequest(
          `${import.meta.env.VITE_BACKEND_URL}/api/users`
        );
        console.log("log> responseData:-");
        console.log(responseData);
        setLoadedUsers(responseData.users); // setLoadedUsers(responseData.allUsers);
      } catch (err) {
        console.log(`log> Error: ${err.message}`);
      }
    };
    fetchUsers();
  }, [sendRequest]);

  return (
    <>
      <ErrorModal error={error} onClear={clearError} />
      {isLoading && (
        <div className="center">
          <LoadingSpinner />
        </div>
      )}
      {!isLoading && loadedUsers && <UsersList items={loadedUsers} />}
    </>
  );
};

export default Users;
