function ProfessorInformation({
  name,
  email,
  id,
}: {
  name: string;
  email: string;
  id: number;
}) {
  return (
    <div>
      <h1>Professor Information</h1>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <p>Id: {id}</p>
    </div>
  );
}

export default ProfessorInformation;
