export const dynamicParams = false;

export async function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }, { id: "3" }];
}

const IndividualProductPage = async ({
  params,
}: {
  params: { id: string };
}) => {
  const { id } = await params;
  return (
    <div>
      <h1>Individual Product Page</h1>
      <p>Product ID: {id}</p>
    </div>
  );
};

export default IndividualProductPage;
