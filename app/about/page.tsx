import { cookies } from "next/headers";

const AboutPage = async () => {
  const cookieStore = await cookies();
  const theme = cookieStore.get("theme")?.value || "light";
  console.log(theme);
  return <div>About Page {new Date().toLocaleTimeString()}</div>;
};

export default AboutPage;
