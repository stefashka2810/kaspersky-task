import { BrowserRouter, Route, Routes } from "react-router-dom";
import WelcomePage from "../../pages/welcome/WelcomePage.tsx";
import UsersPage from "../../pages/users/UsersPage.tsx";
import GroupsPage from "../../pages/groups/GroupsPage.tsx";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={"/"} element={<WelcomePage></WelcomePage>}></Route>
        <Route path={"/users"} element={<UsersPage></UsersPage>}></Route>
        <Route path={"/groups"} element={<GroupsPage></GroupsPage>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
