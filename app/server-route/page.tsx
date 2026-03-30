import { serverSideFunction } from "../utils/server-utils";

const ServerRoutePage = () => {
  const result = serverSideFunction();
  return <div>Server Route {result}</div>;
};

export default ServerRoutePage;
