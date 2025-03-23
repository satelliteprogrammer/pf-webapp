import { useLoaderData } from "react-router";

export async function loader() {
  return await fetch(`http://localhost:9000/transactions`).then((response) => {
    return response.json();
  });
}

export default function Transactions() {
  const transactions: {
    id: number;
    date: string;
    description: string;
    value: number;
  }[] = useLoaderData<typeof loader>();

  return (
    <table>
      <thead>
        <tr>
          <th scope="col">date</th>
          <th scope="col">description</th>
          <th scope="col">value</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((t) => (
          <tr>
            <th>{t.date}</th>
            <td>{t.description}</td>
            <td>{t.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
