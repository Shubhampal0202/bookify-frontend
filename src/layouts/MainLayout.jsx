import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <main className="pt-16">
      <Outlet />
    </main>
  );
}

export default MainLayout;
