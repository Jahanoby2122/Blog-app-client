import { userService } from "@/services/user.service";

const HomePage = async () => {
  const { data, error } = await userService.getSession();

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div>
      <h1>Home Page</h1>
      <p>Welcome, {data?.user?.name || "User"} 👋</p>
    </div>
  );
};

export default HomePage;