import { Link } from "react-router-dom";
import { CiLight } from "react-icons/ci";
import { CiDark } from "react-icons/ci";
import { useTheme } from "../context/ThemeContext";

const Header = () => {
  const { isDark, setIsDark } = useTheme();

  console.log(isDark);

  return (
    <>
      <div className="bg-green-500 px-10 py-2 flex justify-between items-center sticky top-0 z-999">
        <Link to={"/"} className="text-2xl font-bold">
          My Store
        </Link>

        <div className="flex gap-5">
          <Link to={"/products"}>Products</Link>
          <Link to={"/add-product"}>Add Product</Link>

          <div className="relative flex gap-4 items-center border border-green-700 px-2 rounded-full">
            <div
              className={`absolute border w-1/2 h-full rounded-full ${isDark ? "left-1/2" : "left-0"} duration-200`}
            ></div>
            <CiLight
              onClick={() => setIsDark(false)}
              className="cursor-pointer"
            />

            <CiDark
              onClick={() => setIsDark(true)}
              className="cursor-pointer"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
