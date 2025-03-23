import { useLoaderData } from "react-router";

export async function loader() {
  return await fetch(`http://localhost:9000/banks`).then((response) => {
    return response.json();
  });
}

export default function Banks() {
  const data: {
    id: string;
    name: string;
  }[] = useLoaderData<typeof loader>();

  return (
    <table>
      <thead>
        <tr>
          <th scope="col">id</th>
          <th scope="col">name</th>
        </tr>
      </thead>
      <tbody>
        {data.map((t) => (
          <tr>
            <th>{t.id}</th>
            <td>{t.name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
