import { useTheme } from "../context/ThemeContext";

const Home = () => {
  const { isDark } = useTheme();

  return (
    <>
      <div
        className={`w-full h-[90vh] flex justify-center items-center ${isDark ? "bg-black" : ""}`}
      >
        <div className={`text-3xl ${isDark ? "text-white" : ""}`}>
          Welcome to My Store
        </div>
      </div>
    </>
  );
};

export default Home;