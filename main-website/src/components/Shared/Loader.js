// components/Loader.js
import { ClipLoader } from "react-spinners";

const Loader = ({ loading }) => (
  <div className="flex justify-center items-center h-screen">
    <ClipLoader color="#3498db" loading={loading} size={150} />
  </div>
);

export default Loader;
